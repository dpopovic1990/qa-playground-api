## Introduction

When testing an application through its user interface,
you are often interacting with a backend system indirectly.

API testing allows you to communicate with that system
directly, without relying on the user interface.

This makes it possible to investigate application behavior,
validate business rules, and collect technical evidence
that may not be visible through the UI.

## Client-Server Communication

A client sends a request to a server.

The server processes the request and returns a response.

The server may also communicate with a database or
other internal components before returning that response.

```text
Client
  |
  | HTTP Request
  v
Backend API
  |
  | Database Query
  v
PostgreSQL
  |
  | Query Result
  v
Backend API
  |
  | HTTP Response
  v
Client
```

As a QA engineer, you should understand that the HTTP
response represents only one part of this process.

## HTTP Request Components

An HTTP request can contain:

| Component | Purpose |
|-----------|---------|
| Method | Defines the requested operation |
| URL | Identifies the target resource |
| Headers | Provide request metadata |
| Query parameters | Provide filtering or other options |
| Request body | Contains data sent to the server |

Common HTTP methods include:

- GET: Retrieve a resource.
- POST: Submit data or create a resource.
- PUT: Replace a resource.
- PATCH: Partially update a resource.
- DELETE: Remove a resource.

Not every API supports every HTTP method.

## HTTP Response Components

An HTTP response typically contains:

- Status code
- Response headers
- Response body

Common status codes:

| Status | Meaning |
|--------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

## Your First API Request

Make sure QA Playground API is running.

Open the following endpoint in your browser:

http://localhost:3000/health

Alternatively, use Swagger UI:

http://localhost:3000/api-docs/

The expected response is:

```json
{
  "status": "ok",
  "service": "qa-playground-api"
}
```

## What Does HTTP 200 Actually Prove?

A successful HTTP response does not automatically prove
that all business rules were applied correctly.

Consider a financial transaction.

The API may return HTTP 200, but you may still need
to verify:

- Whether the account balance was updated correctly.
- Whether the transaction was persisted.
- Whether duplicate transactions were created.
- Whether related data remains consistent.

These questions require additional investigation.

## Think Like a Technical QA Engineer

Before deciding that a test has passed, ask yourself:

- What operation did I request?
- What behavior did I expect?
- What did the system actually return?
- What evidence supports my conclusion?
- What have I not verified yet?

## Key Takeaways

- API testing provides direct access to backend behavior.
- HTTP status codes are important but not sufficient.
- A successful response does not guarantee data integrity.
- Testing should be based on evidence and expected behavior.
- Technical QA requires understanding how system layers interact.