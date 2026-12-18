# MetaSync Refactoring Plan

This document outlines incremental, low-risk refactoring opportunities for the MetaSync codebase.

## 1. Standardize Strategy Patterns

**Current Issue:** The various metafield sync strategies have nearly identical constructors with duplicated code.

**Proposed Solution:** Create a factory method in the BaseMetafieldSyncStrategy class to reduce duplication and standardize instantiation.

**Benefits:**
- Reduced code duplication
- Consistent initialization pattern
- Easier to add new strategy types

## 3. Consistent Logging

**Current Issue:** Some modules use LoggingUtils while others call consola directly.

**Proposed Solution:** Ensure LoggingUtils is used consistently across all modules instead of direct consola calls.

**Benefits:**
- Uniform logging format
- Centralized logging configuration
- Easier to add logging features (like log levels or file output)

## 4. Convert to TypeScript

**Current Issue:** The codebase lacks type safety.

**Proposed Solution:** Start with one utility file at a time to add type safety while maintaining compatibility.

**Benefits:**
- Type safety
- Better IDE support
- Self-documenting code
- Easier refactoring

## 5. Modularize run.js

**Current Issue:** The run.js file is quite large (547 lines) and handles multiple responsibilities.

**Proposed Solution:** Extract command handlers into separate modules and create a more modular CLI structure.

**Benefits:**
- Improved code organization
- Better separation of concerns
- Easier to test individual components

## 6. Add Input Validation

**Current Issue:** Many methods lack formal parameter validation.

**Proposed Solution:** Implement parameter validation in public methods to catch errors early.

**Benefits:**
- Fail fast with helpful error messages
- Prevents subtle bugs caused by incorrect parameters
- Self-documenting code

## 7. Extract Common GraphQL Queries

**Current Issue:** GraphQL queries may be repeated across strategy classes.

**Proposed Solution:** Move repeated queries from strategy classes into a dedicated queries module.

**Benefits:**
- DRY (Don't Repeat Yourself)
- Easier to maintain and update queries
- Better separation of concerns

## 8. Create Configuration Class

**Current Issue:** Direct access to .shops.json throughout the codebase.

**Proposed Solution:** Replace direct access with a proper Config class that validates settings.

**Benefits:**
- Centralized configuration management
- Validation of config values
- Easier to add features like environment-specific configs

## Implementation Order

For minimal risk, implement these changes in the following order:

1. Consistent Logging (quick win)
2. Input Validation (improves stability)
3. Extract Common GraphQL Queries (reduces duplication)
4. Create Configuration Class (improves architecture)
5. Improve Error Handling (strengthens reliability)
6. Standardize Strategy Patterns (unifies code patterns)
7. Modularize run.js (better organization)
8. Convert to TypeScript (gradual transformation)

Each change should be implemented separately with appropriate tests to ensure functionality is preserved.
