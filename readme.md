# Project Documentation: Express API

## 1. System Requirements
- Podman
- Docker Compose
- Node.js v24.11.1 + NPM

## 2. Infrastructure Setup
This project uses Podman as an alternative to Docker Desktop.

### Initial Configuration
1. Install required binaries:
   `brew install podman docker-compose`

2. Initialize the Podman virtual machine (Required once):
   `npm run infra:start-engine`

### Database Management
The PostgreSQL instance is managed via the `/infra` directory. Data is persisted locally in `infra/db_data/`.

- Start Postgres in detached mode: `npm run infra:up`
- Access the database terminal (psql): `npm run db_shell`
- Shut down infrastructure: `npm run infra:down`

## 3. Project Architecture
The application follows a strictly decoupled Layered Architecture.

### Directory Structure
- `/infra`: Container orchestration and persistent database volumes.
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
| npm run infra:up | Resolves Podman socket and executes docker-compose. |
| npm run infra:logs | Follows stdout/stderr from the database container. |
| npm run db:shell | Execs into the container to run psql. |