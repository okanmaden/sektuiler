# AI & Backend Setup — AetherRetro

## Stack

| Layer | Tool |
|-------|------|
| Hosting | **Vercel** (Next.js 16 app + serverless API routes) |
| Database | **Neon Postgres** (serverless) — driver: `@neondatabase/serverless` |
| AI | **Anthropic Claude** (`claude-sonnet-4-6`) via `@anthropic-ai/sdk` |
| State | Zustand (client) → REST → Postgres |

## Provision Neon on Vercel

1. Vercel Dashboard → Project → **Storage** → Connect Database → **Neon**
2. Vercel injects `DATABASE_URL` automatically into all environments
3. (Local dev) copy the pooled connection string from neon.tech → `.env.local`

## Apply the schema

After first deploy or locally:

```bash
curl -X POST http://localhost:3000/api/db-init \
  -H "x-init-token: $INIT_TOKEN"
```

Schema lives in `src/lib/db/schema.sql` — idempotent (`create table if not exists`).

## REST API

| Method | Path | Purpose |
|--------|------|---------|
| `GET`  | `/api/actions?session_id=` | list tasks |
| `POST` | `/api/actions` | create task (auto called by chat bar) |
| `PATCH`| `/api/actions/:id` | update title/status/category/assignee |
| `DELETE`| `/api/actions/:id` | delete task |
| `POST` | `/api/users` | upsert user |
| `GET`  | `/api/users/:id` | read user |
| `PATCH`| `/api/users/:id` | update avatar_state, coordinates, gold, xp |
| `POST` | `/api/sessions` | create retro session |
| `GET`  | `/api/sessions/:id` | read session |
| `PATCH`| `/api/sessions/:id` | change phase |
| `POST` | `/api/votes` | cast vote (upsert) |
| `POST` | `/api/ai-extract` | Claude classifier (title, tags, xp) |
| `POST` | `/api/db-init` | apply schema (token-gated) |

## Frontend client

`src/lib/api/client.ts` exposes `api.{listActions, createAction, updateAction, ...}`.

`useTaskStore.refreshFromRemote()` hydrates local tasks from Postgres.
`useTaskStore.addTaskRemote()` creates remote + updates local.
Chat bar submit fires `POST /api/actions` in background (fire-and-forget).

## Realtime

Not enabled. Add Pusher / Ably / Vercel KV pub-sub or a simple polling hook
when multi-user presence is needed.

## Agentic Workflow

`/api/ai-extract` classifies retro notes. Future: tool-use loop to assign
tasks, summarize sprint, generate PDF.

---

## Geliştirme Sürecinde Kullanılan AI Araçları

### 1. GitHub Copilot (Agent Mode)
- **Model**: Claude Opus 4.6 (Copilot üzerinden)
- **Kullanım**: Kod yazımı, refactoring, component oluşturma, bug fix
- **Yapılandırma**: `.github/copilot-instructions.md` ile proje bağlamı sağlandı

### 2. Claude Code
- **Model**: Claude claude-sonnet-4-6
- **Kullanım**: Mimari tasarım, multi-agent workflow orchestration
- **Yapılandırma**: `CLAUDE.md` dosyası ile proje kuralları verildi

### 3. Figma MCP Server
- **Kullanım**: Figma tasarım dosyasından doğrudan kod üretimi
- **Akış**: `get_design_context` → React + Tailwind kodu → proje adaptasyonu

## MCP (Model Context Protocol) Sunucuları

| MCP Server | Kullanım |
|------------|----------|
| Figma MCP | Tasarım → kod dönüşümü |
| GitKraken MCP | Git operasyonları, commit, branch |
| Nx MCP | Workspace yönetimi |

## Agent Yapılandırma Dosyaları

| Dosya | Amaç |
|-------|-------|
| `CLAUDE.md` | Claude Code agent — tech stack, mimari, komutlar |
| `AGENTS.md` | Next.js 16 agent kuralları |
| `Project.md` | Multi-agent iş akışı planı |
| `.github/copilot-instructions.md` | GitHub Copilot talimatları |

## Visual Stress Logic (AI-Driven)

| Koşul | Avatar State | CSS Class |
|-------|-------------|-----------|
| `pending_tasks > 3` | sweating | `.animate-sweat` |
| `due_date < 24h` | panicking | `.animate-panic` |
| Tüm görevler tamam | efficient | `.animate-aura` |
