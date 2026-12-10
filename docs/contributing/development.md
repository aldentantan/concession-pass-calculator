# Development Commands

Use Node.js 22 LTS (22.12+) and npm. Dependencies and lockfiles belong
to the individual applications. The root package has no dependencies or lockfile;
run `npm run setup`, rather than root `npm ci`, to install both applications.

## From the repository root

- `npm run setup`: run `npm ci` in `frontend/`, then `backend/`.
- `npm run dev` or `npm run dev:frontend`: start Vite with hot reload.
- `npm run dev:backend`: start the API with ts-node-dev in a second terminal.
- `npm run build`: build both applications, stopping on the first failure.
- `npm run build:frontend`: run frontend TypeScript checks and Vite build.
- `npm run build:backend`: compile the backend with TypeScript.
- `npm test` or `npm run test:backend`: run the backend test suite.
- `npm run lint` / `npm run lint:fix`: check/fix frontend ESLint findings.
- `npm run format` / `npm run format:check`: write/check frontend formatting.
- `npm run preview`: serve the frontend production bundle after building it.

Forward options through root scripts with `--`, for example
`npm run dev:frontend -- --host 127.0.0.1`.

## From an application directory

Both applications support `npm ci`, `npm run dev`, and `npm run build` using only
files inside their directory. The frontend also supports lint, format, and
preview commands; the backend supports `npm start` after building, and `npm test`.
There is no backend lint/format command or frontend test runner configured.

To format selected frontend files from the root:

```sh
cd frontend
npx prettier --write src/path/to/file.tsx
```

The existing frontend has not been normalized, so a full formatting check may
report pre-existing differences. Root formatting commands do not format backend
code or contributor documentation. For changed documentation, use the frontend's
installed Prettier explicitly:

```sh
frontend/node_modules/.bin/prettier --config frontend/.prettierrc.json --check README.md 'docs/contributing/*.md'
```

From `backend/`, `npm run ingest:bus-data` refreshes LTA bus stops/routes, and
`npm run ingest:mrt-od-distances` generates directed MRT origin-to-destination
distance data using Playwright. These tools and the SQL scripts require deliberate
data setup; do not run them during routine validation or a source-snapshot update.

See [configuration](configuration.md), [testing](testing.md), and
[deployment](deployment.md) for their prerequisites.
