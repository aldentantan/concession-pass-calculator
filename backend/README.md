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
