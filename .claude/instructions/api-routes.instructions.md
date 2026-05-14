---
description: "Use when creating or editing Next.js API routes. Covers input validation, error handling, and Neon Postgres query patterns."
applyTo: "src/app/api/**"
---

# API Route Rules

- Use `NextRequest` and `NextResponse` from `next/server`
- Validate all request body inputs before processing
- Return proper HTTP status codes: 400 (bad input), 401 (unauthorized), 404 (not found), 500 (server error)
- Never expose API keys or secrets in responses
- Use typed query helpers from `src/lib/db/queries.ts`
- AI routes use `claude-sonnet-4-6` via `@anthropic-ai/sdk`
- `db-init` route requires `x-init-token` header matching `INIT_TOKEN` env var
