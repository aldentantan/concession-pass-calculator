# Configuration and Security

Keep separate local environment files: `frontend/.env` and `backend/.env`.
Each application provides a tracked `.env.example` containing placeholders.
Copy examples only when an environment file does not already exist. Root scripts
run commands in the application directory, so Vite and dotenv load the right file.
There is no shared root environment file.

## Frontend

Required values:

```dotenv
VITE_SUPABASE_URL=<project-url>
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=<publishable-key>
```

`VITE_API_URL` defaults to `http://localhost:3000` in
`frontend/src/utils/apiClient.ts`; set it to the Cloud Run service URL in Vercel.
Vite embeds these values at build time. All `VITE_*` values are browser-visible;
never put server keys or secrets in them.

## Backend

- `PORT`: API listening port. Use `3000` locally to match the frontend default;
  Cloud Run supplies its configured container port.
- `DATABASE_URL`: Postgres connection string for the schema and transport/fare data.
- `SUPABASE_URL` and `SUPABASE_SECRET_KEY`: server-side Supabase client settings.
- `SUPABASE_JWT_SECRET`: verification secret for authenticated API requests.
- `LTA_API_ACCOUNT_KEY`: required only by the bus-data ingestion scripts.

`backend/schema.sql` and `backend/scripts/` contain the existing schema,
reference-data SQL, and LTA ingestion tools. Schema/data changes are not automatic;
use a development database for testing and inspect scripts before executing them.
The backend checks its database connection on startup. Fare integration tests
require reachable, populated Postgres; the parser regression stubs distance
lookups but still imports database configuration and requires `DATABASE_URL`.

MRT distance lookup uses direct, directed origin-to-destination rows in
`mrt_edges`, rather than shortest paths over adjacent-station edges. The schema
also includes bus-refresh metadata. Importing a newer backend snapshot does not
apply SQL or refresh database contents; review data updates separately if the
configured development database lacks the required tables or reference rows.

CORS currently allows `http://localhost:5173` and
`https://concession-pass-calculator.vercel.app`. Use the same frontend host and
port locally, or explicitly update CORS when introducing a different origin.

## Private files

Environment files, private PDFs, test fixture contents, dependency folders,
compiled output, parser text, and generated reports are ignored by Git. Docker
also excludes backend secrets and private inputs. Keep credentials and statements
out of commits and image build contexts; `.env.example` must contain placeholders
only. Configure production secrets in the existing deployment providers.
