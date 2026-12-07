## Exercise 1 — Verify Application Availability

Send a GET request to:

```http
GET /health
```

Record:

- HTTP status code
- Response body
- Content-Type header
- Response time

Explain what this response proves about the application.

What does it not prove?

## Exercise 2 — Explore Available Resources

Open Swagger UI:

http://localhost:3000/api-docs/

Explore the available endpoints.

Identify:

- Endpoints used to retrieve data.
- Endpoints used to create resources.
- Endpoints that require path parameters.
- Endpoints that support query parameters.
- Endpoints that require a request body.

## Exercise 3 — Retrieve Users

Send the following request:

```http
GET /api/v1/users?page=1&limit=5
```

Inspect the response.

Record:

- Number of returned users
- Pagination metadata
- Data types of returned fields
- Any fields that require further investigation

Does HTTP 200 prove that every returned user
contains correct data?

Explain your answer.

## Exercise 4 — Investigate an Unknown Endpoint

Send:

```http
GET /unknown
```

Record the status code and response body.

Compare the result with your expectations.

## Exercise 5 — Investigate an Unsupported Method

Send:

```http
POST /health
```

Compare this response with the response from:

```http
GET /health
```

Explain why the same URL can produce different results
depending on the HTTP method.

## Exercise 6 — Document Your Findings

Write a short investigation summary containing:

- Tested endpoint
- HTTP method
- Expected result
- Actual result
- Supporting evidence
- Additional verification you would recommend

Focus on explaining your observations rather than
simply marking each test as passed or failed.