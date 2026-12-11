When an API response differs from your expectations,
approach the problem systematically.

1. Review the API contract and expected behavior.
2. Confirm the request method, URL, headers,
   parameters, and body.
3. Reproduce the observed behavior.
4. Collect technical evidence.
5. Compare the expected and actual results.
6. Formulate possible explanations.
7. Perform targeted checks to verify your hypotheses.
8. Document the findings and remaining uncertainties.

Depending on the problem, additional evidence
may come from:

- Application logs.
- Database queries.
- HTTP response headers.
- Configuration settings.
- Performance measurements.

Do not assume that every unexpected result is
automatically a backend defect.

The issue could also involve incorrect test data,
an invalid request, an environment problem,
or an incorrect expectation.

**Key takeaway:** Investigate before assigning
a root cause.