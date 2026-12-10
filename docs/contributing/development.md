# Development Commands

- `npm ci`: install dependencies from `package-lock.json`.
- `npm run dev`: start Vite with hot reload.
- `npm run lint`: run ESLint with TypeScript, React Hooks, and Fast Refresh rules.
- `npm run lint:fix`: apply available ESLint fixes; review the resulting diff.
- `npm run format`: format the repository with Prettier.
- `npm run format:check`: check formatting without changing files.
- `npm run preview`: serve the production bundle locally after running `npm run build`.

To format only files you changed, run `npx prettier --write path/to/file.tsx`. The existing source has not been reformatted as part of the tooling setup, so a repository-wide formatting check may report pre-existing differences.

See [configuration](configuration.md) for the environment variables required to run the app and [testing](testing.md) for validation guidance.
