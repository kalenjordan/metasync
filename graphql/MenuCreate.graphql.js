const logger = require("../utils/Logger");
/**
 * GraphQL mutation to create a menu
 */
module.exports = `#graphql
  mutation CreateMenu($title: String!, $handle: String!, $items: [MenuItemCreateInput!]!) {
    menuCreate(title: $title, handle: $handle, items: $items) {
      menu {
        id
        title
        handle
        isDefault
        items {
          id
          title
          type
          url
          resourceId
          tags
          items {
            id
            title
            type
            url
            resourceId
            tags
          }
        }
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;
