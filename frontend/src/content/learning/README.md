# Learning Content Contribution Guide

QA Playground uses a content-driven architecture.

New educational lessons can be added without
creating new React components.

## Learning Paths

Available learning paths are defined in:

`paths.json`

Each learning path must have a unique ID and order.

## Adding a New Lesson

Create a directory inside the appropriate learning path.

Example:

```text
api-testing/
└── my-new-lesson/
    ├── metadata.json
    ├── lesson.md
    ├── tasks.md
    ├── hints.md
    └── solution.md
```

## Lesson Metadata

Example metadata.json:

```json
{
  "id": "my-new-lesson",
  "pathId": "api-testing",
  "title": "My New Lesson",
  "description": "A short lesson description.",
  "difficulty": "beginner",
  "estimatedMinutes": 30,
  "order": 2,
  "tags": ["API", "Testing"],
  "prerequisites": [],
  "objectives": [
    "Understand the tested concept",
    "Collect technical evidence"
  ]
}
```

Supported difficulty levels:

- beginner
- intermediate
- advanced

## Content Files

| File | Purpose |
|------|---------|
| lesson.md | Theory and technical concepts |
| tasks.md | Practical exercises |
| hints.md | Investigation guidance |
| solution.md | Solutions and explanations |

## Educational Principles

Lessons should encourage learners to:

- Understand the system under test.
- Define expected behavior.
- Investigate actual behavior.
- Collect reproducible technical evidence.
- Distinguish symptoms from potential root causes.
- Explain conclusions and remaining uncertainties.

Avoid exercises that focus exclusively on
checking HTTP status codes.

Practical examples should be reproducible using
the QA Playground environment.

Solutions should explain why a result occurs,
not only provide the expected answer.

## Validation

From the frontend directory, run:

```bash
npm test
npm run lint
npm run build
```

All quality checks must pass before submitting
a pull request.

Structural validation does not replace technical
review of educational content.