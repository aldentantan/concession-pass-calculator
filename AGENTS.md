# Repository Guidelines

This monorepo compares Singapore concession passes using SimplyGo statements.
`frontend/` contains the React/TypeScript Vite app; `backend/` contains the
Express/TypeScript API for PDF processing, trip distances, and fare calculation.
Read the application-specific `AGENTS.md` before working in either folder.

Each application has its own package manifest and lockfile. Keep installations,
builds, environment files, and deployment contexts independent. Do not introduce
shared packages or change API contracts as part of structural changes.

From the root, `npm run setup` installs both applications and `npm run build`
builds both. The frontend build includes TypeScript project checks (`tsc -b`)
and Vite; the backend build runs `tsc`. There is no separate typecheck script.
Root lint/format commands cover the frontend; `npm test` runs backend tests with
private-fixture and database prerequisites. Report pre-existing failures and
unavailable prerequisites explicitly.

After completing each task, review the relevant documentation and update it when
the task changes documented behavior, commands, configuration, structure, or
contributor guidance.

## Task-Specific Guides

- [Project structure](docs/contributing/project-structure.md): modules and assets.
- [Development commands](docs/contributing/development.md): install, run, preview.
- [Coding conventions](docs/contributing/coding-conventions.md): TypeScript/React.
- [Testing](docs/contributing/testing.md): checks and private fixtures.
- [Git workflow](docs/contributing/git-workflow.md): commits and PRs.
- [Configuration and security](docs/contributing/configuration.md): environments.
- [Deployment](docs/contributing/deployment.md): Vercel and Cloud Run migration.
