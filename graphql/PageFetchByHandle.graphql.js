const logger = require("../utils/Logger");
/**
 * GraphQL query to fetch a page by its handle
 */
module.exports = `#graphql
  query GetPageByHandle($handle: String!) {
    pages(first: 1, query: $handle) {
      nodes {
        id
        handle
      }
    }
  }
`;
