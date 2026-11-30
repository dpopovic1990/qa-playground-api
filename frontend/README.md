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