# Concession Pass Calculator

Compare Singapore concession passes using uploaded SimplyGo statements. This
monorepo contains a React/TypeScript frontend and an Express/TypeScript backend
for PDF processing, trip distances, and fare calculation.

```text
frontend/       Vite app, deployed to Vercel
backend/        API, tests, SQL, and Dockerfile, deployed to Cloud Run
docs/contributing/  Development and deployment guides
```

Each application owns its dependencies and lockfile. There are no npm workspaces
or shared runtime packages; either application can be installed and built alone.

## Local development

Use Node.js 22 LTS (22.12+) and npm. This satisfies both applications' locked
dependency requirements. The backend Dockerfile retains Node.js 20, whose current
image also satisfies the backend requirements.

From the repository root:

```sh
npm run setup
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

Fill in both environment files with your Supabase configuration and a database
containing the backend schema and transport/fare data. If local environment files
already exist, keep them instead of copying over them. Backend secrets belong
only in `backend/.env`. See [configuration](docs/contributing/configuration.md).

Run the applications in separate terminals:

```sh
npm run dev:frontend
```

```sh
npm run dev:backend
```

The frontend runs at `http://localhost:5173`; the example backend configuration
uses `http://localhost:3000`. `npm run dev` also starts the frontend.

## Checks

```sh
npm run build
npm run lint
npm run format:check
npm test
```

The build checks both applications. Lint and format commands currently cover only
the frontend; tests run the backend's existing Node.js test suite. Backend tests
require private PDF fixtures, and fare tests also require a populated database.
See [testing](docs/contributing/testing.md) for setup and existing check failures.

For application-specific commands, see [development](docs/contributing/development.md).

## Deployment

Deploy each application from its own directory. Keep the existing Vercel project
and Cloud Run service, URLs, and environment configuration. The repository move
requires changes to their build settings before deploying the new layout:

- Vercel Root Directory: `frontend`.
- Cloud Run GitHub trigger: this repository, with `backend/Dockerfile` as the
  Dockerfile source location and `backend` as the Docker build context.

Follow the [deployment migration checklist](docs/contributing/deployment.md),
including validation of the new trigger before retiring the old one. Repository
changes do not update either provider's live settings automatically.
