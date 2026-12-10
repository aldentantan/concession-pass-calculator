# Project Structure

- `src/pages/`: route screens for uploads, statements, authentication, and trip summaries.
- `src/components/`: shared UI; `ui/` contains reusable button and card primitives.
- `src/contexts/`: authentication and trip state.
- `src/hooks/`: reusable React hooks.
- `src/services/`: statement and PDF API operations.
- `src/utils/`: API client, commuter mappings, pass options, and helpers.
- `src/types.ts`: shared domain types.
- `src/theme.ts` and CSS files: styling alongside MUI and Tailwind.
- `src/assets/`: imported images; `public/`: static assets.
- `dist/`: generated production bundle.

The backend is separate from this repository; the frontend sends PDFs to it for processing and fare calculation.
