## Exercise 1 — Application Availability

Expected HTTP status: 200 OK.

Expected response:

```json
{
  "status": "ok",
  "service": "qa-playground-api"
}
```

This confirms that the application can respond to
the health endpoint.

It does not independently prove that every endpoint,
database operation, or business rule works correctly.

## Exercise 2 — Available Resources

Swagger documents the available API operations
and their expected request and response structures.

The API includes operations related to health checks,
users, accounts, and financial transactions.

Documentation describes the expected contract.

Testing verifies whether the implementation behaves
according to that contract.

## Exercise 3 — Retrieve Users

Expected HTTP status: 200 OK.

The response should contain a data collection
and pagination metadata.

With the default seeded database, requesting five
users should return five records.

The total number of users may differ if additional
test or performance data has been generated.

HTTP 200 alone does not prove that the returned
records match the database or business requirements.

Additional database verification may be required.

## Exercise 4 — Unknown Endpoint

Expected HTTP status: 404 Not Found.

The requested endpoint is not registered.

Verify that the error response is understandable
and does not expose unnecessary internal information.

## Exercise 5 — Unsupported Method

GET /health returns HTTP 200.

POST /health returns HTTP 404 in the current
QA Playground API implementation.

Some APIs return HTTP 405 Method Not Allowed
for unsupported methods instead.

The expected behavior should be evaluated against
the documented API contract.

## Exercise 6 — Example Investigation Summary

| Field | Observation |
|-------|-------------|
| Endpoint | /health |
| Method | GET |
| Expected result | HTTP 200 and service status |
| Actual result | HTTP 200 with expected response body |
| Evidence | HTTP response headers and JSON body |
| Conclusion | Health endpoint responds successfully |
| Additional verification | Database connectivity and business endpoints |

## Final Learning Point

A technical QA engineer should be able to explain
why a test passed, what evidence supports that conclusion,
and which aspects of the system remain unverified.