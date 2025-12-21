# Project Documentation: Express API

## 1. System Requirements
- Node.js v24.11.1 + NPM

## 2. Infrastructure Setup
This project requires psql db access.

### Initial Configuration
1. Install required modules:
   `npm i`

2. Create the db:
   `npm run migrate:create`

3. Seed the db:
   `npm run migrate:up`

## 3. Project Architecture
The application follows a strictly decoupled Layered Architecture.

### Directory Structure
- `migrations`: where the db migrations live
- `seeds`: where the db seeds live
- `/src/config`: Connection pool logic (node-postgres) and environment variables.
- `/src/models`: TypeScript interfaces defining the shape of data.
- `/src/repositories`: Data Access Layer. Contains raw SQL and Result-Set mapping.
- `/src/services`: Business Logic Layer. Orchestrates repositories and handles logic.
- `/src/controllers`: Transport Layer. Parses HTTP requests and manages responses.
- `/src/schemas`: Runtime validation using Zod for incoming request bodies.
- `/src/routes`: Express route definitions.

## 4. Engineering Standards

### Unit testing
All code should have 100% coverage via UT.

### Validation
Request bodies must be validated at the Controller level using Zod schemas before being passed to the Service layer. This prevents malformed data from entering the business logic.

## 5. Scripts Reference

| Command | Action |
| :--- | :--- |
| npm run dev | Executes entry point via tsx watch for hot-reloading. |
| npm run build | Compiles source code to dist/ using tsc. |
| npm run lint | Analyzes code quality via ESLint. |