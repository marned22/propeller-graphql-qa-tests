# GraphQL API Test Suite

A comprehensive test suite for GraphQL APIs using Jest and Axios. This project tests user and album operations against the GraphQLZero API.

## Project Structure

```
babel.config.cjs
package.json
README.md
.github/
    workflows/
        ci.yml
__tests__/
    album.test.js
    user.test.js
graphql/
    mutations/
        albumMutations.js
        userMutations.js
    queries/
        albumQueries.js
        userQueries.js
utils/
    graphqlclient.js
```

## Features

- **User Operations**: Create, update, delete users, fetch user by ID, and get all users
- **Album Operations**: Create, update, delete albums, fetch album by ID, and get albums by user
- **Error Handling**: Tests for non-existent resources
- **GraphQL Client**: Reusable client using [`graphqlRequest`](utils/graphqlclient.js) function
- **Modular Queries**: Organized GraphQL queries and mutations in separate files
- **CI/CD Integration**: Automated testing with GitHub Actions
- **Multi-version Testing**: Tests against Node.js 18.x, 20.x, and 22.x

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install


## Running Tests

To run all tests:

```bash
npm test
```

To run tests with coverage:

```bash
npm run test:coverage
```

To run tests in watch mode:

```bash
npm run test:watch
```

To run specific test files:

```bash
# Run user tests only
npx jest __tests__/user.test.js

# Run album tests only
npx jest __tests__/album.test.js
```

### CI/CD Pipeline

This project includes automated testing via GitHub Actions:

- **Triggers**: Runs on push to `main`/`develop`, pull requests, and daily at 9 AM UTC
- **Multi-version Testing**: Tests against Node.js 18.x, 20.x, and 22.x
- **Artifacts**: Collects test results and coverage reports
- **Configuration**: See [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

## API Endpoint

The tests use the GraphQLZero API: `https://graphqlzero.almansi.me/api`

## Test Coverage

### User Tests ([__tests__/user.test.js](__tests__/user.test.js))
- ✅ Get user by ID
- ✅ Get all users
- ✅ Create a new user
- ✅ Update a user (full and partial updates)
- ✅ Delete a user
- ✅ Handle non-existent users

### Album Tests ([__tests__/album.test.js](__tests__/album.test.js))
- ✅ Get album by ID
- ✅ Get albums by user
- ✅ Create a new album
- ✅ Update an album (full and partial updates)
- ✅ Delete an album
- ✅ Handle non-existent albums

## GraphQL Operations

### Queries
- [`GET_USER_BY_ID`](graphql/queries/userQueries.js) - Fetch user details by ID
- [`GET_USERS`](graphql/queries/userQueries.js) - Fetch all users
- [`GET_ALBUM_BY_ID`](graphql/queries/albumQueries.js) - Fetch album details by ID
- [`GET_ALBUMS_BY_USER`](graphql/queries/albumQueries.js) - Fetch albums for a specific user

### Mutations
- [`CREATE_USER`](graphql/mutations/userMutations.js) - Create a new user
- [`UPDATE_USER`](graphql/mutations/userMutations.js) - Update an existing user
- [`DELETE_USER`](graphql/mutations/userMutations.js) - Delete a user
- [`CREATE_ALBUM`](graphql/mutations/albumMutations.js) - Create a new album
- [`UPDATE_ALBUM`](graphql/mutations/albumMutations.js) - Update an existing album
- [`DELETE_ALBUM`](graphql/mutations/albumMutations.js) - Delete an album

## Dependencies

### Runtime Dependencies
- `axios` - HTTP client for GraphQL requests

### Development Dependencies
- `jest` - Testing framework
- `babel-jest` - Babel transformer for Jest
- `@babel/core` - Babel core functionality
- `@babel/preset-env` - Babel preset for environment-specific transforms

## Configuration Files

The project uses:
- **Babel**: Configured in [babel.config.cjs](babel.config.cjs) for ES6+ support
- **Jest**: Configured via [package.json](package.json) with ES module support
- **GraphQL Client**: Custom client in [utils/graphqlclient.js](utils/graphqlclient.js)
- **CI/CD**: GitHub Actions workflow in [.github/workflows/ci.yml](.github/workflows/ci.yml)