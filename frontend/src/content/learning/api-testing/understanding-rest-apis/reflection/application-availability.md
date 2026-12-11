Consider the following request:

```http
GET /health
```

A successful response demonstrates that the health
endpoint is reachable and responds successfully.

However, this does not automatically verify:

- Database connectivity.
- Availability of every API endpoint.
- Correct business logic.
- Availability of external dependencies.
- System behavior under load.

The scope of a health check depends on its
implementation.

To investigate database-dependent functionality,
send an additional request:

```http
GET /api/v1/users?page=1&limit=5
```

Compare the observed behavior with the expected
behavior and collect supporting evidence.

**Key takeaway:** Understand what a particular
check verifies before drawing conclusions about
the entire system.