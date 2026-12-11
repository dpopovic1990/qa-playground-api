# QA Playground Frontend

The frontend application for the QA Playground
Technical Learning Platform.

## Purpose

The platform is designed to help QA engineers develop
practical technical skills through guided learning,
backend investigation, database testing, QA challenges,
and performance engineering exercises.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Oxlint

## Getting Started

Prerequisites:

- Node.js 24
- npm

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:5173

## Quality Checks

Run from the `frontend` directory:

```bash
npm test
npm run build
npm run lint
npm audit
```

The production build automatically runs all tests through `prebuild`,
then TypeScript compilation and Vite bundling.

### Automated Tests

| Test file | Tests | Scope |
|---|---:|---|
| `learning-content.test.mjs` | 54 | Metadata and Markdown integrity |
| `investigation-notes.test.mjs` | 19 | Notes, field counts and summary formatting |
| `lesson-navigation.test.mjs` | 12 | Ordering, boundaries and path isolation |
| `knowledge-reflection.test.mjs` | 18 | Answer progress and summary formatting |
| **Total** | **103** | |

Tests use the native Node.js 24 test runner. The test script discovers
`tests/*.test.mjs`. Type stripping does not replace TypeScript checking.

The content validator checks required metadata, difficulty, unique IDs
and ordering, path references, positive duration, objectives, directory
consistency, required Markdown files and non-empty content. Tasks, hints
and reflection questions require matching files; orphan Markdown files
are rejected. Reflection question text is also required.

### Continuous Integration

The dedicated frontend workflow runs on pushes to main, pull requests
against main and manual dispatch. It uses Node.js 24, `npm ci`, lint,
`npm run build` (including tests), and `npm audit --audit-level=high`.
Browser E2E coverage is planned; these tests do not verify UI interactions.

## Project Structure

| Directory | Responsibility |
|---|---|
| `src/components/layout` | Shared application layout |
| `src/components/ui` | Reusable UI components |
| `src/components/learning` | Lesson rendering and interactive learning components |
| `src/config` | Application and syntax highlighting configuration |
| `src/content/learning` | Learning paths, JSON metadata and Markdown |
| `src/pages` | Route-level page components |
| `src/services` | Learning content discovery and loading |
| `src/types` | Learning and investigation models |
| `src/utils` | Testable investigation, navigation and reflection logic |
| `scripts` | Content validation |
| `tests` | Content validation and unit tests |
| `public` | Static assets |

## Development Status

Implemented:

- Application shell, responsive navigation, dashboard and client-side routing
- Reusable UI components, custom visual identity and not found page
- Content-driven learning architecture and automatic content discovery
- Four structured learning paths and one implemented lesson
- Dynamic learning path and lesson routes
- Six lesson sections: Overview, Lesson, Tasks, Hints, Solution and Reflection
- Markdown rendering, syntax highlighting and copyable code blocks
- Interactive task checklists and progressive hints
- Per-task investigation notes and Markdown summary export
- Solution reveal and open-ended knowledge reflection with reference explanations
- Metadata-driven previous/next lesson navigation
- Route-based code splitting and page loading fallback
- 103 automated tests and dedicated frontend CI

Planned:

- Persistent learning progress and progress dashboard
- Additional learning sessions and QA challenges
- Isolated Bug Lab and Performance Lab
- Docker integration
- Automated browser end-to-end testing

### Current Limitations

Start the backend separately for practical API exercises (see the
[root README](../README.md)). Learning activities use temporary React
state: switching sections preserves it, but refreshing or leaving a
lesson resets it. Copy investigation and reflection summaries before
leaving. Answers are not automatically graded. Previous/next links
require multiple lessons to be available in the same path.

For adding lessons, see the [Learning Content Contribution Guide](src/content/learning/README.md).

## License

MIT License.