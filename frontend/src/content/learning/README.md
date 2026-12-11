# Learning Content Contribution Guide

QA Playground uses a content-driven architecture.

New educational lessons can be added without
creating new React components.

## Learning Paths

Available learning paths are defined in:

`paths.json`

Each learning path must have a unique ID and order.

## Adding a New Lesson

Create a directory inside the appropriate learning path. Example:

```text
api-testing/
└── my-new-lesson/
    ├── metadata.json
    ├── lesson.md
    ├── solution.md
    ├── tasks/
    │   └── first-task.md
    ├── hints/
    │   └── first-hint.md
    └── reflection/
        └── first-question.md
```

## Lesson Metadata

Complete example `metadata.json`:

```json
{
  "id": "my-new-lesson",
  "pathId": "api-testing",
  "title": "My New Lesson",
  "description": "Practice investigating API behavior.",
  "difficulty": "beginner",
  "estimatedMinutes": 30,
  "order": 2,
  "tags": ["HTTP"],
  "prerequisites": [],
  "objectives": ["Collect reproducible technical evidence"],
  "tasks": [
    { "id": "first-task", "title": "Inspect a Response", "order": 1 }
  ],
  "hints": [
    { "id": "first-hint", "title": "Response Guidance", "order": 1 }
  ],
  "reflection": [
    {
      "id": "first-question",
      "title": "Evidence and Conclusions",
      "question": "What does your evidence actually prove?",
      "order": 1
    }
  ]
}
```

Supported difficulty levels: `beginner`, `intermediate`, `advanced`.
IDs use lowercase letters, digits and hyphen-separated segments.
The lesson directory must match its `pathId` and `id`. Lesson IDs and
positive order values must be unique within their learning path.
Choose an unused order value. Duration must be a positive integer;
objectives must contain at least one non-empty string. Tags and
prerequisites are arrays of non-empty strings (empty arrays are allowed).

## Content Files

| File | Purpose |
|---|---|
| `lesson.md` | Theory and technical concepts |
| `solution.md` | Solutions and explanations |
| `tasks/<task-id>.md` | Individual practical exercise |
| `hints/<hint-id>.md` | Individual investigation hint |
| `reflection/<question-id>.md` | Reference explanation for a reflection question |

The legacy `tasks.md` and `hints.md` files are no longer used.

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

## Practical Task Structure

Each learning session must contain at least one
practical task.

Tasks are defined in the lesson metadata using:

- A unique task ID within the lesson.
- A descriptive title.
- A positive and unique order.

Each task must have a corresponding Markdown file
inside the tasks directory.

The Markdown filename must match the task ID.

Example:

Task ID: verify-application-availability

Content file:

tasks/verify-application-availability.md

Task IDs should remain stable because they will be
used for tracking learning progress.

Task content should encourage independent
investigation, evidence collection, and technical
reasoning.

The content validator rejects missing files,
duplicate IDs, invalid ordering, empty task content,
and unregistered Markdown files.

## Progressive Hint Structure

Each lesson must contain at least one hint. Define a stable ID,
descriptive title and positive unique order in `hints`. Each ID must
match a non-empty Markdown file in `hints/`. Hints are revealed
sequentially by order. Start with broad investigative guidance and
progress toward more specific technical direction. Avoid giving away
complete solutions prematurely.

## Knowledge Reflection Structure

Each lesson must contain at least one reflection question. Define a
stable ID, title, non-empty question text and positive unique order in
`reflection`. Each ID must match a non-empty Markdown file in
`reflection/` containing the reference explanation.

Use open-ended questions that encourage learners to explain reasoning,
interpret evidence and identify remaining uncertainties. Reference
explanations can be revealed independently; answers are not graded.

## Shared Content Rules

Task, hint and reflection IDs and order values must be unique within
their respective collection. Keep IDs stable for future progress
tracking. Every registered item requires a matching non-empty Markdown
file; missing directories, missing files, directories used as files and
orphan Markdown files are rejected. Use fenced code blocks for technical
examples and never include real credentials or personal data.

## Validation

From the frontend directory, run:

```bash
npm test
npm run lint
npm run build
npm audit
```

All quality checks must pass before submitting
a pull request.

The build automatically runs the test suite through `prebuild`.

Structural validation does not replace technical
review of educational content.