# Frontend Guidelines

Read the root `AGENTS.md` and relevant guides in `../docs/contributing/`.

- Run commands from this folder, or use root forwarding commands.
- `npm ci` installs this app; `npm run dev` starts Vite.
- `npm run build` runs `tsc -b` and Vite. There is no separate typecheck script.
- Run `npm run lint` and `npm run format:check` for changes; distinguish existing
  failures from regressions. No frontend automated test runner is configured.
- Keep API calls in `src/services/` and the shared client in
  `src/utils/apiClient.ts`. Domain types live in `src/types.ts`.
- Prettier and ESLint configuration in this folder applies to the frontend.
- Environment files belong here. All `VITE_*` values are browser-visible;
  backend credentials must never appear in frontend code or configuration.
- Vercel deploys this folder; preserve its SPA rewrite in `vercel.json`.
