# Coding Conventions

- Use Prettier with two-space indentation, double quotes, semicolons, trailing commas, LF line endings, and an 80-column print width. The frontend configuration is in `frontend/.prettierrc.json`.
- Name components and pages in PascalCase, such as `UploadPage.tsx`.
- Prefix hooks with `use`, such as `useIsMobile.ts`.
- Name utilities and services in camelCase, such as `commuterCategory.ts`.
- Put shared domain types in each application's `src/types.ts`; no shared package is configured.
- Keep frontend API calls in `frontend/src/services/` and its shared client in `frontend/src/utils/apiClient.ts`.
- Keep context definitions in `frontend/src/contexts/*ContextState.ts`, provider
  components in the existing `.tsx` files, and consumer hooks in
  `frontend/src/hooks/`. Import `useAuth` and `useTripContext` from their hook
  modules so provider files export components only.
- Supply endpoint response types to the API client's generic methods. JSON is
  parsed as `unknown` before the response-type assertion; generic types do not
  validate server payloads at runtime. Narrow error payloads before reading them.

Frontend TypeScript checks are defined in `frontend/tsconfig.app.json`; lint rules are in `frontend/eslint.config.js`. Backend compilation is defined in `backend/tsconfig.json` and emits CommonJS. The packages keep separate TypeScript versions and module settings.

## ESLint Rules

- Recommended JavaScript/TypeScript checks and React hook-order violations are errors. Use primitive types such as `boolean`, rather than `Boolean`.
- `eqeqeq` requires strict equality (`===` and `!==`).
- Explicit `any`, missing effect dependencies, and Fast Refresh export restrictions produce warnings. Address them when changing the affected code; prefer typed API responses as the client evolves.
- Prettier handles formatting; `eslint-config-prettier` is applied last to disable conflicting lint rules.

Type-aware promise rules are not enabled yet. Consider `@typescript-eslint/no-floating-promises` and `@typescript-eslint/no-misused-promises` in a future async-handling cleanup.

## Backend

The backend has no configured ESLint or Prettier command. Preserve existing style
in untouched code. Keep HTTP handling in routes/controllers, business logic in
services, and database queries in repositories. Backend domain types live in
`backend/src/types.ts`; inspect frontend consumers when changing API responses.
Root lint/format commands intentionally apply only to the frontend.
