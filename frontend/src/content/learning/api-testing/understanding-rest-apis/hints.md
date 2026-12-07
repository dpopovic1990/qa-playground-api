## Hint 1 — Application Availability

A health endpoint usually provides limited information
about the availability of an application.

Consider whether this endpoint actually verifies
database connectivity or business functionality.

## Hint 2 — Response Validation

Inspect the complete response, not only the status code.

Look at response headers, body structure, field values,
and pagination metadata.

## Hint 3 — HTTP Methods

The combination of an HTTP method and URL identifies
an API operation.

A URL that supports GET does not necessarily support POST.

## Hint 4 — Evidence

A test result should explain what was verified
and what evidence supports the conclusion.

Avoid making assumptions about parts of the system
that were not tested.