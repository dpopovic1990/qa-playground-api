# Backend testing

The last confirmed baseline is 49 integration tests. Run from repository root:

```powershell
docker compose --env-file .env.ci --profile testing run --build --rm api-tests
```

CI runs this command on pushes and PRs targeting main. Do not run volume-deleting cleanup locally without explicit approval. Verify API contracts, validation, database integrity, concurrency and pagination when relevant. Performance experiments use synthetic datasets and are documented in the README and docs/performance/. Report actual results, not assumed passes.
