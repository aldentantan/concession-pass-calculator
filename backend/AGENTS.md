# Backend Guidelines

Read the root `AGENTS.md` and relevant guides in `../docs/contributing/`.

- Run commands from this folder, or use root forwarding commands, so dotenv and
  parser output resolve inside the backend.
- `npm ci` installs this app; `npm run dev` starts ts-node-dev; `npm run build`
  compiles TypeScript; `npm start` runs the compiled server.
- This application uses CommonJS TypeScript output. Keep its package and
  TypeScript configuration independent of the frontend's ESM/Vite configuration.
- Keep HTTP routes/controllers, services, and repositories in their existing
  layers. Read both sides before changing API contracts or shared domain shapes.
- `npm test` uses Node.js's test runner with ts-node. Private PDF fixtures belong
  under ignored `tests/fixtures/`; fare tests need a populated database. Do not
  silently skip unavailable fixtures or claim database-backed tests passed.
- No backend lint or format command is configured. Preserve existing style in
  untouched code; do not apply frontend React lint rules to this app.
- Environment files and server secrets belong here. Never commit statement PDFs,
  parser text output, generated reports, or credentials.
- `Dockerfile` builds from this directory alone. Cloud Run supplies `PORT` and
  server secrets; do not bake them into images.
- SQL and LTA ingestion scripts can modify the database. Do not run them as part
  of routine build or test verification.
