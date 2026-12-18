const logger = require("../utils/Logger");
const {
  MenuFetchAll,
  MenuCreate,
  MenuUpdate,
  PageFetchByHandle,
  ProductFetchByHandle,
  CollectionFetchByHandle
} = require('../graphql');

class MenuSyncStrategy {
  constructor(sourceClient, targetClient, options) {
    this.sourceClient = sourceClient;
    this.targetClient = targetClient;
    this.options = options;
    this.debug = options.debug;
  }

  async fetchMenus(client) {
    try {
      const menus = [];
      let hasNextPage = true;
      let cursor = null;

      while (hasNextPage) {
        const variables = {
          first: 250,
          after: cursor
        };

        const result = await client.graphql(MenuFetchAll, variables, 'FetchMenus');

        if (result.menus.edges) {
          result.menus.edges.forEach(edge => {
            menus.push(edge.node);
          });
        }

        hasNextPage = result.menus.pageInfo.hasNextPage;
        cursor = result.menus.pageInfo.endCursor;
      }

      return menus;
    } catch (error) {
      logger.error(`Error fetching menus: ${error.message}`);
      return [];
    }
  }

  async createMenu(client, menu) {
    const variables = {
      title: menu.title,
      handle: menu.handle,
      items: await this.processMenuItems(menu.items, client)
    };

    if (this.options.notADrill) {
      try {
        const result = await client.graphql(MenuCreate, variables, 'CreateMenu');
        if (result.menuCreate.userErrors.length > 0) {
          logger.error(`Failed to create menu "${menu.title}":`, result.menuCreate.userErrors);
          return null;
        }
        return result.menuCreate.menu;
      } catch (error) {
        logger.error(`Error creating menu "${menu.title}": ${error.message}`);
        return null;
      }
    } else {
      logger.info(`[DRY RUN] Would create menu "${menu.title}"`);
      return { id: "dry-run-id", title: menu.title, handle: menu.handle };
    }
  }

  async updateMenu(client, menu, existingMenu) {
    const variables = {
      id: existingMenu.id,
      title: menu.title,
      handle: menu.handle,
      items: await this.processMenuItems(menu.items, client)
    };

    if (this.options.notADrill) {
      try {
        const result = await client.graphql(MenuUpdate, variables, 'UpdateMenu');
        if (result.menuUpdate.userErrors.length > 0) {
          logger.error(`Failed to update menu "${menu.title}":`, result.menuUpdate.userErrors);
          return null;
        }
        return result.menuUpdate.menu;
      } catch (error) {
        logger.error(`Error updating menu "${menu.title}": ${error.message}`);
        return null;
      }
    } else {
      logger.info(`[DRY RUN] Would update menu "${menu.title}"`);
      return { id: existingMenu.id, title: menu.title, handle: menu.handle };
    }
  }

  async lookupResourceByHandle(client, resourceType, handle) {
    if (!handle || !resourceType) {
      return null;
    }

    try {
      let result;
      switch (resourceType.toUpperCase()) {
        case 'PAGE':
          result = await client.graphql(PageFetchByHandle, { handle: `handle:${handle}` }, 'GetPageByHandle');
          return result.pages.nodes.length > 0 ? result.pages.nodes[0].id : null;

        case 'PRODUCT':
          result = await client.graphql(ProductFetchByHandle, { handle }, 'GetProductByHandle');
          return result.productByHandle ? result.productByHandle.id : null;

        case 'COLLECTION':
          result = await client.graphql(CollectionFetchByHandle, { handle }, 'GetCollectionByHandle');
          return result.collectionByHandle ? result.collectionByHandle.id : null;

        default:
          logger.debug(`Resource type ${resourceType} not supported for handle lookup`);
          return null;
      }
    } catch (error) {
      logger.debug(`Failed to lookup ${resourceType} with handle "${handle}": ${error.message}`);
      return null;
    }
  }

  extractHandleFromUrl(url, resourceType) {
    if (!url || !resourceType) {
      return null;
    }

    try {
      // Extract handle from common Shopify URL patterns
      const patterns = {
        'PAGE': /\/pages\/([^\/\?]+)/,
        'PRODUCT': /\/products\/([^\/\?]+)/,
        'COLLECTION': /\/collections\/([^\/\?]+)/
      };

      const pattern = patterns[resourceType.toUpperCase()];
      if (pattern) {
        const match = url.match(pattern);
        return match ? match[1] : null;
      }
    } catch (error) {
      logger.debug(`Failed to extract handle from URL "${url}": ${error.message}`);
    }

    return null;
  }

  async processMenuItems(items, targetClient) {
    if (!items || items.length === 0) {
      return [];
    }

    const processedItems = [];

    for (const item of items) {
      const processedItem = {
        title: item.title,
        type: item.type,
        url: item.url,
        resourceId: item.resourceId,
        tags: item.tags || []
      };

      // Handle resource lookups for supported types
      if (item.type && ['PAGE', 'PRODUCT', 'COLLECTION'].includes(item.type.toUpperCase())) {
        let handle = null;

        // Try to extract handle from URL if no resourceId or if resourceId looks like a GID
        if (item.url && (!item.resourceId || item.resourceId.includes('gid://shopify'))) {
          handle = this.extractHandleFromUrl(item.url, item.type);
        }

        if (handle) {
          logger.debug(`Looking up ${item.type} with handle: ${handle}`);
          const targetResourceId = await this.lookupResourceByHandle(targetClient, item.type, handle);

          if (targetResourceId) {
            processedItem.resourceId = targetResourceId;
            logger.debug(`Found ${item.type} ID: ${targetResourceId}`);
          } else {
            logger.warn(`Could not find ${item.type} with handle "${handle}" in target shop`);
            // Keep the original resourceId or URL
          }
        } else {
          logger.debug(`No handle found for ${item.type} menu item: ${item.title}`);
        }
      }

      // Process nested items if they exist
      if (item.items && item.items.length > 0) {
        processedItem.items = await this.processMenuItems(item.items, targetClient);
      }

      processedItems.push(processedItem);
    }

    return processedItems;
  }

  // --- Sync Orchestration Methods ---

  async sync() {
    logger.info(`Syncing menus...`);

    // Fetch menus from source and target shops
    const sourceMenus = await this.fetchMenus(this.sourceClient);
    logger.info(`Found ${sourceMenus.length} menu(s) in source shop`);

    const targetMenus = await this.fetchMenus(this.targetClient);
    logger.info(`Found ${targetMenus.length} menu(s) in target shop`);

    // Create map of target menus by handle for easy lookup
    const targetMenuMap = targetMenus.reduce((map, menu) => {
      if (menu.handle) {
        map[menu.handle] = menu;
      }
      return map;
    }, {});

    const results = { created: 0, updated: 0, skipped: 0, failed: 0 };
    let processedCount = 0;

    // Process each source menu
    for (const menu of sourceMenus) {
      if (processedCount >= this.options.limit) {
        logger.info(`Reached processing limit (${this.options.limit}). Stopping menu sync.`);
        break;
      }

      if (menu.handle && targetMenuMap[menu.handle]) {
        // Update existing menu
        logger.info(`Updating menu: ${menu.title}`);
        const updated = await this.updateMenu(this.targetClient, menu, targetMenuMap[menu.handle]);
        updated ? results.updated++ : results.failed++;
      } else {
        // Create new menu
        logger.info(`Creating menu: ${menu.title}`);
        const created = await this.createMenu(this.targetClient, menu);
        created ? results.created++ : results.failed++;
      }

      processedCount++;
    }

    logger.success(`Finished syncing menus.`);
    return { definitionResults: results, dataResults: null };
  }
}

module.exports = MenuSyncStrategy;
