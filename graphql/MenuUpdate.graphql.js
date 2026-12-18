const logger = require("../utils/Logger");
/**
 * GraphQL mutation to update a menu
 */
module.exports = `#graphql
  mutation UpdateMenu($id: ID!, $title: String!, $handle: String, $items: [MenuItemUpdateInput!]!) {
    menuUpdate(id: $id, title: $title, handle: $handle, items: $items) {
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
