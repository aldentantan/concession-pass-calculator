# Testing

Run these commands from the monorepo root:

```sh
npm run build
npm run lint
npm run format:check
npm test
```

`npm run build` runs frontend TypeScript checks and the Vite production build,
then compiles the backend. Lint/format commands cover only the frontend. There is
no frontend automated test runner or coverage threshold, and no backend lint or
format command.

Report pre-existing failures separately from regressions. At migration baseline,
frontend lint reports two conditional-hook errors in `NoTripsModal.tsx` and
`UploadGateModal.tsx`, plus ten warnings. Frontend formatting also has existing
differences. Use targeted Prettier checks for changed files; avoid reformatting
unrelated application code during structural changes.

## Backend fixtures and database

The existing test suite uses Node.js's test runner with `ts-node/register`.
`npm test` forwards to `backend/`, ensuring dotenv loads `backend/.env` and parser
output stays in that folder. Tests must not depend on another checkout's paths.

Supply these private files locally; none are committed:

```text
backend/tests/fixtures/
  SimplyGo Statement Sep 2026 2249.pdf
  SimplyGo Statement Mar 2026 7039.pdf
  pdfs/
    SimplyGo Statement Feb 2026 7039.pdf
    SimplyGo Statement Sep 2025 0681.pdf
```

- `pdfParserTimeRange.test.ts` uses the September 2026 2249 fixture and stubs
  distance lookups. It needs `DATABASE_URL` set because the parser imports the
  database module, but does not query the database in this regression.
- `passUsageFares.test.ts` uses the February, September 2025, and March fixtures
  above and requires a populated development database.
- `fareDiscrepancies.test.ts` scans `SimplyGo Statement*.pdf` files directly under
  `tests/fixtures/` (not subfolders), uses the database, and writes its report to
  ignored `backend/output/fare-discrepancies.json`. Optional variables
  `FARE_TEST_COMMUTER_TYPE` (`adult` by default, or `student`) and
  `FARE_TEST_TOLERANCE_CENTS` (default `4`) control the comparison.

The migration copies available local September 2026 statements into the ignored
fixture directory. The other three statements must be supplied separately before
the full suite can pass. Missing PDFs or unavailable database access are test
prerequisite failures; do not silently skip them or describe the suite as passing.
Tests parse PDFs and write ignored parser text to `backend/output.txt`.

Run only the parser regression from the root with:

```sh
cd backend
node --test -r ts-node/register tests/pdfParserTimeRange.test.ts
```

## Manual checks

Check affected flows: guest/authenticated uploads and errors, commuter selection,
date ranges, pass comparisons, and mobile layouts for UI changes. For a structural
migration, also start both development commands, check a frontend deep link, and
build the backend container using `docker build -t concession-pass-backend ./backend`
from the root. Check an upload against the local backend when database access is
available; report environment limitations explicitly.
