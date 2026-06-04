# FreshMart Backend

NestJS backend foundation for FreshMart.

## Current Scope

This repository currently contains the application foundation only:

- Validated environment configuration
- Global API prefix and URI versioning
- CORS configuration from environment variables
- Global request validation
- Swagger setup controlled by environment variables
- Health and readiness endpoints
- Prisma database service
- OpenTelemetry instrumentation

Domain modules such as products, catalog, cart, orders, payments, and inventory are intentionally not included yet.

## Requirements

- Node.js
- pnpm
- PostgreSQL

## Environment

Copy `.env.example` to `.env` and adjust values for your machine.

Important variables:

- `APP_PORT`: HTTP port for the API
- `API_PREFIX`: Global route prefix, for example `api`
- `CORS_ORIGINS`: Comma-separated allowed frontend origins
- `SWAGGER_ENABLED`: Enables or disables Swagger docs
- `DATABASE_URL`: Runtime database connection string
- `DIRECT_URL`: Direct migration database connection string
- `OTEL_ENABLED`: Enables or disables tracing

## Install

```bash
pnpm install
```

## Run

```bash
pnpm run start:dev
```

Default local URLs:

- API: `http://localhost:4000/api`
- Health: `http://localhost:4000/api/v1/health`
- Readiness: `http://localhost:4000/api/v1/health/readiness`
- Swagger: `http://localhost:4000/api/docs`

## Test

```bash
pnpm test
pnpm run test:e2e
```

## Build

```bash
pnpm build
```

## Architecture Notes

Bootstrap concerns live in `src/bootstrap`:

- `app.setup.ts`: Applies global app setup
- `bootstrap.config.ts`: Reads validated runtime config
- `cors-options.factory.ts`: Creates CORS options
- `swagger.setup.ts`: Configures Swagger
- `validation-pipe.factory.ts`: Creates the global validation pipe

Infrastructure modules live separately:

- `src/config`: Environment validation
- `src/database`: Prisma service and module
- `src/health`: Health and readiness endpoints

Feature modules should be added as separate modules when domain work starts.
