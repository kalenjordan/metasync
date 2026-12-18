# Codebase Structure
Generated: 2025-05-11T13:29:04.951Z

## Root Directory: metasync-refactor

## .shops.json (23 lines)
(JSON file, 0.6 KB)

## constants.js (11 lines)
(No methods found)

## package.json (31 lines)
(JSON file, 0.5 KB)

## run.js (547 lines)
Imports:
- require('path')
- require('fs')
- require('commander')
- require('shopify-api-node')
- require('./utils/ShopifyClient')
- require('consola')
- require('./constants')
- require('./strategies/MetaobjectSyncStrategy')
- require('./strategies/ProductMetafieldSyncStrategy')
- require('./strategies/CompanyMetafieldSyncStrategy')
- require('./strategies/OrderMetafieldSyncStrategy')
- require('./strategies/VariantMetafieldSyncStrategy')
- require('./strategies/CustomerMetafieldSyncStrategy')
- require('./strategies/PageSyncStrategy')
- require('./strategies/ProductSyncStrategy')

Methods:
- function getShopConfig(shopName: string): Object|null [16 lines]
  - Description: Get shop configuration from .shops.json file by shop name
- constructor  constructor(options = ...): Object|null [48 lines]
  - Description: function Object() { [native code] }
  - Calls: getShopConfig
- const addCommonOptions = (command) => {...} : Object|null [9 lines]
-  setupCommandLineOptions(): Object|null [193 lines]
  - Calls: addCommonOptions
-  run(): Object|null [190 lines]
-  fetchMetaobjectDefinitions(client, type = ...): Object|null [34 lines]
- function main(): Object|null [28 lines]
  - Calls: getShopConfig

## strategies/

## strategies/BaseMetafieldSyncStrategy.js (327 lines)
Imports:
- require('consola')

Methods:
- constructor  constructor(sourceClient, targetClient, options, ownerType) [11 lines]
  - Description: function Object() { [native code] }
-  fetchMetafieldDefinitions(client, namespace = ..., key = ...) [29 lines]
-  createMetafieldDefinition(client, definition) [44 lines]
-  updateMetafieldDefinition(client, definition, existingDefinition) [44 lines]
-  getMetaobjectDefinitionTypeById(client, definitionId) [21 lines]
-  getMetaobjectDefinitionIdByType(client, definitionType) [21 lines]
-  syncDefinitionsOnly() [98 lines]
-  listAvailableDefinitions() [14 lines]
-  sync() [25 lines]

## strategies/CompanyMetafieldSyncStrategy.js (15 lines)
Imports:
- require('consola')
- require('./BaseMetafieldSyncStrategy')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [4 lines]
  - Description: function Object() { [native code] }

## strategies/CustomerMetafieldSyncStrategy.js (10 lines)
Imports:
- require('./BaseMetafieldSyncStrategy')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [3 lines]
  - Description: function Object() { [native code] }

## strategies/MetaobjectSyncStrategy.js (476 lines)
Imports:
- require('consola')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [6 lines]
  - Description: function Object() { [native code] }
-  fetchMetaobjectDefinitions(client, type = ...) [95 lines]
-  getFieldTypeName(field) [9 lines]
-  processFieldDefinition(field) [22 lines]
-  createMetaobjectDefinition(client, definition) [33 lines]
-  updateMetaobjectDefinition(client, definition, existingDefinition) [46 lines]
-  fetchMetaobjects(client, type) [23 lines]
-  createMetaobject(client, metaobject, definitionType) [34 lines]
-  updateMetaobject(client, metaobject, existingMetaobject) [33 lines]
-  syncDefinitionsOnly() [36 lines]
-  syncDataOnly(definitionTypes) [67 lines]
-  listAvailableDefinitions() [13 lines]
-  sync() [28 lines]

## strategies/OrderMetafieldSyncStrategy.js (10 lines)
Imports:
- require('./BaseMetafieldSyncStrategy')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [3 lines]
  - Description: function Object() { [native code] }

## strategies/PageSyncStrategy.js (206 lines)
Imports:
- require('consola')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [6 lines]
  - Description: function Object() { [native code] }
-  fetchPages(client) [34 lines]
-  createPage(client, page) [51 lines]
-  updatePage(client, page, existingPage) [54 lines]
-  sync() [46 lines]

## strategies/ProductMetafieldSyncStrategy.js (14 lines)
Imports:
- require('./BaseMetafieldSyncStrategy')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [4 lines]
  - Description: function Object() { [native code] }

## strategies/ProductSyncStrategy.js (795 lines)
Imports:
- require('consola')
- require('../constants')
- require('chalk')
- require('../utils/MetafieldHandler')
- require('../utils/ProductImageHandler')
- require('../utils/ShopifyIDUtils')
- require('../utils/ProductPublicationHandler')
- require('../utils/ProductBaseHandler')
- require('../utils/LoggingUtils')
- require('../utils/ProductVariantHandler')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [24 lines]
  - Description: function Object() { [native code] }
-  fetchProducts(client, limit = ..., options = ...) [208 lines]
-  getProductByHandle(client, handle) [148 lines]
-  createProduct(client, product) [65 lines]
-  updateProduct(client, product, existingProduct) [63 lines]
-  updateProductVariants(client, productId, sourceVariants) [3 lines]
-  sync() [222 lines]

## strategies/VariantMetafieldSyncStrategy.js (10 lines)
Imports:
- require('./BaseMetafieldSyncStrategy')

Methods:
- constructor  constructor(sourceClient, targetClient, options) [3 lines]
  - Description: function Object() { [native code] }

## utils/

## utils/LoggingUtils.js (115 lines)
Imports:
- require('consola')
- require('chalk')

Methods:
-  logProductAction(message: string, title: string, handle: string, type: string = ..., level: number = ...) [16 lines]
-  success(message: string, level: string = ...) [5 lines]
-  error(message: string, level: string = ..., data: Object = ...) [8 lines]
-  warn(message: string, level: string = ...) [4 lines]
-  info(message: string, level: string = ..., type: string = ...) [12 lines]
-  subdued(message: string, level: string = ...) [4 lines]
-  dryRun(message: string, level: string = ...) [4 lines]

## utils/MetafieldHandler.js (115 lines)
Imports:
- require('consola')
- require('./LoggingUtils')

Methods:
- constructor  constructor(client, options = ...) [6 lines]
  - Description: function Object() { [native code] }
-  syncMetafields(ownerId: string, metafields: Array, logPrefix: string = ...): boolean [87 lines]

## utils/ProductBaseHandler.js (202 lines)
Imports:
- require('consola')
- require('./LoggingUtils')

Methods:
- constructor  constructor(client, options = ...) [5 lines]
  - Description: function Object() { [native code] }
-  createProduct(productInput: Object, logPrefix: string = ...): Promise<Object|null> [39 lines]
-  updateProduct(productId: string, productInput: Object, logPrefix: string = ...): Promise<Object|null> [48 lines]
-  deleteProduct(productId: string, logPrefix: string = ...): Promise<boolean> [43 lines]
-  getProductByHandle(handle: string): Promise<Object|null> [22 lines]

## utils/ProductImageHandler.js (303 lines)
Imports:
- require('consola')
- require('./ShopifyIDUtils')
- require('./LoggingUtils')

Methods:
- constructor  constructor(client, options = ...) [5 lines]
  - Description: function Object() { [native code] }
-  syncProductImages(productId: string, sourceImages: Array, logPrefix: string = ...): Promise<boolean> [113 lines]
-  updateVariantImage(variantId: string, imageId: string, productId: string, logPrefix: string = ...): Promise<boolean> [151 lines]

## utils/ProductPublicationHandler.js (277 lines)
Imports:
- require('consola')
- require('./LoggingUtils')

Methods:
- constructor  constructor(client, options = ...) [5 lines]
  - Description: function Object() { [native code] }
-  syncProductPublications(productId: string, sourcePublications: Array, logPrefix: string = ...): Promise<boolean> [247 lines]

## utils/ProductVariantHandler.js (722 lines)
Imports:
- require('consola')
- require('./LoggingUtils')

Methods:
- constructor  constructor(client, options = ..., dependencies = ...) [9 lines]
  - Description: function Object() { [native code] }
-  updateProductVariants(productId: string, sourceVariants: Array, logPrefix: string = ...): Promise<boolean> [466 lines]
-  createProductVariants(productId: string, variants: Array, logPrefix: string = ...): Promise<boolean> [136 lines]
-  findMatchingVariantByOptions(variants: Array, targetOptions: Array): Object [17 lines]
-  updateVariantImage(variantId: string, imageId: string, productId: string, logPrefix: string = ...): Promise<boolean> [45 lines]

## utils/ShopifyClient.js (254 lines)
Imports:
- require('shopify-api-node')
- require('consola')
- require('chalk')
- require('./LoggingUtils')

Methods:
- constructor  constructor(client: Shopify, debug: boolean = ...) [37 lines]
  - Description: function Object() { [native code] }
-  graphql(queryOrMutation: string, variables = ..., operationName = ...): Promise<object> [85 lines]
-  rest(resource: string, method: string, params = ...): Promise<object> [71 lines]
-  getRateLimits(): object [7 lines]
-  isNearingRateLimit(threshold: number = ...): boolean [12 lines]

## utils/ShopifyIDUtils.js (184 lines)
Methods:
-  isValidID(id: string): boolean [3 lines]
-  getIDType(id: string): string|null [11 lines]
-  isIDType(id: string, type: string): boolean [3 lines]
-  normalizeUrl(url: string): string [7 lines]
-  getProductIdFromVariantId(variantId: string, client: object): Promise<string|null> [21 lines]
-  convertProductImageToMediaImage(imageId: string, productId: string, client: object): Promise<string|null> [85 lines]

