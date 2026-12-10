# Testing

Run these commands from the monorepo root:

```sh
npm run build
npm run lint -- --max-warnings=0
npm run format:check
npm test
```

`npm run build` runs frontend TypeScript checks and the Vite production build,
then compiles the backend. Lint/format commands cover only the frontend. There is
no frontend automated test runner or coverage threshold, and no backend lint or
format command.

Require zero frontend lint errors and warnings. Report pre-existing failures
separately from regressions. Frontend formatting still has existing differences;
use targeted Prettier checks for changed files and avoid reformatting unrelated
application code.

## Backend fixtures and database

The existing test suite uses Node.js's test runner with `ts-node/register`.
`npm test` forwards to `backend/`, ensuring dotenv loads `backend/.env` and parser
output stays in that folder. Tests must not depend on another checkout's paths.

Supply these private files locally; none are committed:

```text
backend/tests/fixtures/
  SimplyGo Statement Sep 2026 2249.pdf
```

- `pdfParserTimeRange.test.ts` uses the September 2026 2249 fixture and stubs
  distance lookups. It needs `DATABASE_URL` set because the parser imports the
  database module, but does not query the database in this regression. The parser
  links the two separately listed bus/MRT transfers on September 14 and 22,
  producing 43 fare journeys from 45 statement entries while retaining 74 trips.
- `statementFares.test.ts` uses the September 2026 2249 fixture and requires a
  populated development database. It checks the 43 linked journey charges against
  the PDF entries combined according to transfer rules, 21 days, 74 trips, and the
  $73.23 total. It also checks that concession calculations preserve the original
  statement and trip charges. This replaces the old pass-usage fixture test;
  pass-usage transfer exclusion is covered by synthetic transfer-rule tests.
- `fareDiscrepancies.test.ts` explicitly uses the same September 2026 2249 fixture,
  verifies the parsed $73.23 total and 43 comparable journeys before checking
  calculated fares, and writes its report to ignored
  `backend/output/fare-discrepancies.json`. Optional variables
  `FARE_TEST_COMMUTER_TYPE` (`adult` by default, or `student`) and
  `FARE_TEST_TOLERANCE_CENTS` (default `4`) control the comparison.

The source snapshot also includes focused tests for off-peak fare timing and
stations, floating-point fare boundaries, transfer linking, PDF page breaks,
exact station lookup, direct MRT distances, and data-ingestion helper functions.
Station-repository tests query the configured database with `SELECT`; the
ingestion-helper tests use synthetic data and do not run the ingestion scripts.

The local September 2026 2249 statement belongs in the ignored fixture directory.
Missing PDFs or unavailable database access are test prerequisite failures;
do not silently skip them or describe the suite as passing.
Tests parse PDFs and write ignored parser text to `backend/output.txt`.

Run only the parser regression from the root with:

```sh
cd backend
node --test -r ts-node/register tests/pdfParserTimeRange.test.ts
```

## Manual checks

### Guest regression checks with Agent Browser

Start `npm run dev:frontend` and `npm run dev:backend` in separate terminals.
Use `http://localhost:5173` and a dedicated Agent Browser session, obtained with
`agent-browser session id --scope worktree --prefix guest-check`.
Pass `--session <name>` on each browser command.

- Upload a local PDF fixture for each commuter category; confirm that undergrad
  uses adult fares and student uses student fares.
- Check missing-input/non-PDF validation, a processing failure, and retry.
- Record summary totals before editing date controls. Editing dates must leave
  loaded results unchanged until **Load Trips** is clicked.
- Load a narrower range, repeat the action, and check empty ranges. The full
  upload in guest session storage must remain intact.
- Verify refresh and return navigation, expanded trip details, the PDF tutorial,
  and desktop/mobile interactions. Guests must not call the authenticated
  `/statements/trips/range` endpoint.
- Check browser errors and request counts for hook failures or repeated loading.
  Wait for MUI calendar/menu overlays to close before clicking controls beneath
  them.

Use temporary browser-scoped response interception for deterministic failure
cases, and distinguish those from live backend checks. Do not submit account or
email requests when verification is scoped to guests. Signed-in behavior needs
separate runtime verification even when lint and builds pass.

### Other affected flows

Check affected flows: guest/authenticated uploads and errors, commuter selection,
date ranges, pass comparisons, and mobile layouts for UI changes. For a structural
migration, also start both development commands, check a frontend deep link, and
build the backend container using `docker build -t concession-pass-backend ./backend`
from the root. Check an upload against the local backend when database access is
available; report environment limitations explicitly.
