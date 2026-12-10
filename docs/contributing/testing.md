# Testing

No automated test framework, test script, or coverage threshold is configured.

For application changes, run `npm run lint`, `npm run format:check`, and `npm run build` before submitting. Report any existing failures separately from failures introduced by the change. Until the existing source is normalized, use `npx prettier --check path/to/changed-file.tsx` to verify changed files as well.

Manually check the affected flows:

- Guest and authenticated uploads, including PDF validation and errors.
- Commuter selection, date ranges, and pass comparisons.
- Mobile layouts for UI changes.

If introducing automated tests, document the runner and command. Colocated `*.test.ts` and `*.test.tsx` files are recommended; this is a proposed convention, not an existing test suite.
