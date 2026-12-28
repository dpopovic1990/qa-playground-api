# Backend architecture

Node.js 24 / Express REST API with PostgreSQL 17. Routes delegate to controllers, services and repositories; validators and middleware handle input and errors. SQL migrations and seed scripts live under database/ and scripts/. Docker Compose provides local API and database services and an isolated testing profile. See README.md and docs/openapi.yaml for setup and contracts. The API has no authentication and is not production-ready. Keep it bound to local interfaces. The educational portal is a separate project; no frontend build is required here.
