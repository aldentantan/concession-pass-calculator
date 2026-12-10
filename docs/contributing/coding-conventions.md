# Coding Conventions

- Use Prettier with two-space indentation, double quotes, semicolons, trailing commas, LF line endings, and an 80-column print width. The configuration is in `.prettierrc.json`.
- Name components and pages in PascalCase, such as `UploadPage.tsx`.
- Prefix hooks with `use`, such as `useIsMobile.ts`.
- Name utilities and services in camelCase, such as `commuterCategory.ts`.
- Put shared domain types in `src/types.ts`.
- Keep API calls in `src/services/` and the shared client in `src/utils/apiClient.ts`.

TypeScript checks are defined in `tsconfig.app.json`; lint rules are in `eslint.config.js`.

## ESLint Rules

- Recommended JavaScript/TypeScript checks and React hook-order violations are errors. Use primitive types such as `boolean`, rather than `Boolean`.
- `eqeqeq` requires strict equality (`===` and `!==`).
- Explicit `any`, missing effect dependencies, and Fast Refresh export restrictions produce warnings. Address them when changing the affected code; prefer typed API responses as the client evolves.
- Prettier handles formatting; `eslint-config-prettier` is applied last to disable conflicting lint rules.

Type-aware promise rules are not enabled yet. Consider `@typescript-eslint/no-floating-promises` and `@typescript-eslint/no-misused-promises` in a future async-handling cleanup.
