# Configuration and Security

Create a local `.env` with these required values:

```dotenv
VITE_SUPABASE_URL=<project-url>
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=<publishable-key>
```

Set `VITE_API_URL` to the backend URL when needed; it defaults to `http://localhost:3000` in `src/utils/apiClient.ts`.

All `VITE_*` values are browser-visible. Never put service-role keys or secrets in them. Keep `.env`, access tokens, and personal statement PDFs out of commits.
