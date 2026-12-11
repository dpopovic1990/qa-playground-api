The combination of an HTTP method and URL identifies
an API operation.

A URL that supports GET does not necessarily support POST.

Compare these two requests:

```http
GET /health
```

```http
POST /health
```

Check the API documentation before deciding whether
the observed behavior represents a defect.

Consider the difference between an unknown resource
and an unsupported HTTP method.