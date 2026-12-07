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

Build the application:

```bash
npm run build
```

Run static analysis:

```bash
npm run lint
```

Check dependencies:

```bash
npm audit
```

### Learning Content Validation

Run the automated learning content validation tests:

```bash
npm test
```

The content validator checks:

- Required metadata fields
- Valid difficulty levels
- Unique learning path IDs
- Unique lesson IDs within each learning path
- Unique ordering
- Valid learning path references
- Positive estimated lesson duration
- Required Markdown files
- Non-empty educational content
- Directory and metadata consistency

Content validation is automatically executed before
every production build through the npm prebuild
lifecycle script.

### Continuous Integration

Frontend quality checks are executed through a
dedicated GitHub Actions workflow.

The workflow validates:

- Dependency installation
- Static analysis
- Learning content integrity
- TypeScript compilation
- Production build
- Dependency security audit
```

## Project Structure

| Directory | Responsibility |
|------------|----------------|
| src/components/layout | Shared application layout |
| src/components/ui | Reusable UI components |
| src/config | Application configuration |
| src/pages | Route-level page components |
| public | Static assets |

## Development Status

The frontend is currently under active development.

Implemented:

- Application shell
- Responsive navigation
- Dashboard
- Client-side routing
- Reusable UI components
- Custom visual identity
- Not found page
- Content-driven learning architecture
- Automatic learning content discovery
- Four structured learning paths
- First complete educational lesson
- Dynamic learning path and lesson routes
- Reusable Markdown renderer
- Learning objectives and prerequisites
- Lesson, Tasks, Hints and Solution sections
- Content metadata validation
- 12 automated content validation tests
- Frontend CI workflow

Planned:

- Learning content engine
- Interactive learning sessions
- QA challenges
- Progress tracking
- Investigation workspace
- Isolated Bug Lab
- Performance Lab
- Docker integration
- Automated frontend testing

## License

MIT License.