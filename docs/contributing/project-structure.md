# Project Structure

This repository contains two independently deployable Node.js applications with
separate package manifests, lockfiles, environment files, and build output.

## Frontend

- `frontend/src/pages/`: upload, statement, authentication, and trip summary routes.
- `frontend/src/components/`: shared UI; `ui/` contains button/card primitives.
- `frontend/src/contexts/` and `frontend/src/hooks/`: state and reusable hooks.
- `frontend/src/services/`: API operations; `frontend/src/utils/`: API client,
  commuter mappings, pass options, and helpers.
- `frontend/src/types.ts`: frontend domain types.
- `frontend/src/theme.ts` and CSS: MUI/Tailwind styling.
- `frontend/src/assets/` and `frontend/public/`: imported and static assets.
- `frontend/dist/`: generated Vite bundle.
- Frontend build, TypeScript, lint, format, and Vercel configuration lives beside
  its package manifest.

## Backend

- `backend/src/index.ts`: Express server mounting `/statements`.
- `backend/src/routes/` and `backend/src/controllers/`: HTTP handling.
- `backend/src/services/`: PDF parsing, trip distances, fares, and statements.
- `backend/src/repositories/`: Postgres access.
- `backend/src/middleware/`: authentication; `backend/src/types.ts`: backend types.
- `backend/schema.sql` and `backend/scripts/`: database/reference data tooling.
- `backend/tests/`: Node.js tests; `backend/tests/fixtures/`: ignored private PDFs.
- `backend/output/` and `backend/output.txt`: ignored reports and parser text.
- `backend/dist/`: generated CommonJS server; `backend/Dockerfile`: Cloud Run image.

## Repository tools

- Root `package.json`: commands forwarding to the independent applications.
- Root and application `AGENTS.md`: shared and application-specific guidance.
- `docs/contributing/`: contributor and deployment guides.
- `.codex/agents/code-reviewer.toml`: project reviewer for both applications.
- `skills-lock.json` and local `.agents/`: agent tooling metadata/installations.

To request a review, ask Codex: "Use the code-reviewer subagent to review my current
changes." The reviewer reports findings without editing files. You can specify
particular files or a branch comparison.

The backend was imported as a tracked-file snapshot from
`aldentantan/concession-pass-calculator-backend`; its earlier commit history
remains in that repository. There is no nested Git repository or submodule.
