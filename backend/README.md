# Concession Pass Calculator Backend

Express/TypeScript API for processing SimplyGo PDF statements, calculating trip
distances and concession fares, and storing statement data in Supabase/Postgres.
This is the backend application within the Concession Pass Calculator monorepo.

## Development

From this directory:

```sh
npm ci
cp .env.example .env
# Fill in the server configuration, then:
npm run dev
```

Keep an existing `.env` instead of overwriting it. The example uses `PORT=3000`.
Use a populated development database; the schema and data scripts are not run
automatically. See [configuration](../docs/contributing/configuration.md).

`npm run build` compiles `src/` to `dist/`; `npm start` runs the compiled server.
`npm test` runs the existing Node.js/ts-node tests, which need private PDF
fixtures and, for fare calculations, database access. See
[testing](../docs/contributing/testing.md).

The September 2026 2249 fixture belongs in ignored `tests/fixtures/`. Its two
separately listed bus-to-train transfers are linked into fare journeys, producing
43 journeys across 21 days and 74 trips while preserving the recorded $73.23.
Concession calculations use the first qualifying Northeast off-peak train trip
in each journey and round combined distances to one decimal place for fare bands.
Invalid transfers within a statement journey produce an `INVALID_TRANSFER` issue;
stop/station lookup issues continue to include `unknownStopName`, which is
optional for other issue codes.

## Reference data tools

- `npm run ingest:bus-data` validates and atomically refreshes both LTA bus
  tables, clears the bus-distance cache, and records the refresh in
  `lta_bus_data_refreshes`. `-- --dry-run` fetches and validates without writes.
  This replaces the separate bus-stop and bus-route ingestion commands.
- `npm run ingest:mrt-od-distances` generates station mappings, resumable progress,
  and SQL for the complete directed MRT/LRT origin-to-destination distance matrix
  using Playwright. Install Chromium with `npx playwright install chromium`
  before deliberately running this tool. It generates files but does
  not apply its SQL to the database.

MRT lookup now matches full station names ignoring case and reads the direct,
directed distance from `mrt_edges`. A development database needs the corresponding
origin-to-destination data from `scripts/populateMrtOriginDestinationDistances.sql`;
the old adjacent-station edge set is insufficient. Review `schema.sql` and the
scripts before deliberately applying database changes. Builds and tests do not
run schema or ingestion scripts.

## Structure

- `src/index.ts`: Express setup, CORS, startup database check, and server.
- `src/routes/` and `src/controllers/`: the `/statements` API.
- `src/services/`: PDF parsing, distances, fare calculation, statement operations.
- `src/repositories/`: database access; `src/types.ts`: domain types.
- `src/middleware/`: token authentication.
- `schema.sql` and `scripts/`: schema, reference data, and LTA ingestion tools.
- `tests/`: regression and database-backed tests; private inputs in
  ignored `tests/fixtures/`, generated reports in ignored `output/`.

## Container deployment

From the monorepo root:

```sh
docker build -t concession-pass-backend ./backend
```

The Dockerfile uses this folder as its complete build context. Its runtime listens
on the `PORT` provided by Cloud Run (8080 in the container configuration). Server
credentials are supplied at runtime, never copied into the image.

See the [deployment checklist](../docs/contributing/deployment.md) for moving the
existing Cloud Run GitHub trigger to the monorepo without replacing the service.
