# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed
- Schema build failed at startup: the `Role` enum used by `@role` was never defined
- `import x from 'cjs-module'` broke under `@swc-node/register` (`esModuleInterop` was implicit only)
- Requests without an `Authorization` header now return 401 `UNAUTHENTICATED` instead of 500
- Docker image: base tag `node:24.19.0-alpine3.21` does not exist, and CI built a `production` stage that was not named
- CI: lint and type check errors, missing `@types/*` packages, and tests that depended on Firebase secrets

### Changed
- Internal JWT verification accepts RS256 only (HS256 was accepted with no code path issuing it)
- Integration tests authenticate with a signed test JWT (`createAuthenticatedUser`) and cover the unauthenticated case

### Removed
- Unused `JWT_SECRET` variable

## [1.0.0] - 2026-03-19

### Added
- Initial boilerplate release
- Apollo Server 5 + Express 4 integration
- Firebase Admin SDK authentication with internal RS256 JWT
- MongoDB connection via Mongoose with migration support (migrate-mongo)
- Redis client with caching utilities
- Google Cloud Pub/Sub publisher setup
- Generic `Example` entity as a template for new domain entities
- GraphQL schema auto-discovery and merging
- `@role` directive for role-based access control
- Winston structured logger with Google Cloud Trace support
- Multi-stage Dockerfile (development / builder / production)
- Docker Compose for local development (app + MongoDB + Redis)
- GitHub Actions CI workflow (lint, type check, test, docker build)
- ESLint + Prettier + EditorConfig code quality setup
- AVA + Supertest integration test setup
- GraphQL Code Generator configuration
- Knip unused code detection
