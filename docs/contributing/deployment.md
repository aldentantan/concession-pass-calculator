# Deployment

The applications deploy independently. The existing Vercel frontend project and
Cloud Run backend service can keep their URLs and production environment values.
Provider settings must be updated to use the monorepo paths; moving repository
files alone does not reconfigure live deployments.

## Vercel

In the existing project's build/deployment settings:

1. Keep the connection to `aldentantan/concession-pass-calculator` and the current
   production branch.
2. Set **Root Directory** to `frontend`.
3. Use the Vite preset, install command `npm ci`, build command `npm run build`,
   and output directory `dist` (all relative to the frontend root).
4. Keep the existing `VITE_SUPABASE_URL`,
   `VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY`, and `VITE_API_URL` values.
5. Validate a preview deployment and a direct visit to an application route before
   promoting the migration. `frontend/vercel.json` retains the SPA rewrite.

Root Directory is a Vercel project setting, not a `vercel.json` property. See
[Vercel's monorepo documentation](https://vercel.com/docs/monorepos).

## Cloud Run GitHub trigger

Use the existing Cloud Run service's source/repository settings to update or
replace its Cloud Build GitHub trigger:

1. Record the existing service, region, production branch, image registry,
   trigger settings, service account, and runtime environment/secret references.
   Keep credentials in the providers; do not copy values into the repository.
2. Connect `aldentantan/concession-pass-calculator` instead of the separate
   backend repository, granting the GitHub integration access if needed.
3. Keep the current production branch filter. Select the Dockerfile build type
   and set source location to `backend/Dockerfile`; its directory, `backend`, is
   the Docker build context. If editing a custom build step, use the equivalent
   `docker build -f backend/Dockerfile backend` from the repository root.
4. Preserve deployment to the same Cloud Run service and region, image registry,
   service account, runtime secrets/environment, IAM, ingress, and container port.
5. If using changed-file filters, include `backend/**` so backend changes trigger
   a build. Do not leave filters pointing to the previous repository layout.
6. Validate the new build and revision, then check frontend upload, authentication,
   and statement/fare responses against the existing service URL.
7. After the monorepo deployment succeeds, disable the old repository trigger to
   avoid competing deployments. Keep its configuration for rollback; archiving
   or deleting the original repository is a separate decision.

Trigger creation can start a deployment immediately when its branch matches.
Coordinate the provider cutover with the migration commit; avoid unrelated pushes
to the old backend repository during the transition.

See [Cloud Run continuous deployment](https://docs.cloud.google.com/run/docs/continuous-deployment)
for the source-location and build-context settings.

## Local container check and rollback

From the monorepo root:

```sh
docker build -t concession-pass-backend ./backend
```

Only backend files are needed. Its `.dockerignore` excludes environment files,
installed dependencies, generated output, and private test PDFs. Cloud Run injects
server configuration at runtime. No root lockfile or frontend files are required.

If deployment validation fails, keep or restore the last known-good Vercel
deployment and Cloud Run revision. Restore the previous trigger connection if
needed. Local verification does not substitute for validating provider settings;
this migration does not change them automatically.
