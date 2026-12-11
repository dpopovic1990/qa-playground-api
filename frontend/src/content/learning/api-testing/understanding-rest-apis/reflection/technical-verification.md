After receiving a successful API response, investigate
the response beyond its HTTP status code.

Depending on the operation, additional verification
may include:

- Response structure and required fields.
- Data types and field values.
- Response headers.
- Business rules and calculations.
- Pagination metadata.
- Database persistence.
- Relevant side effects.
- Authorization and data visibility.
- Response time.

For a request that retrieves users, compare the
returned data with the API contract and, where
appropriate, independently verify it against
the database.

Not every request requires every verification.

The appropriate testing scope depends on the
operation, requirements, and associated risks.

**Key takeaway:** Select verification activities
based on risk and expected system behavior.