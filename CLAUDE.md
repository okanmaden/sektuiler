# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # dev server (localhost:3000)
npm run build     # production build
npm run lint      # ESLint
```

## Tech Stack

- **Next.js 16** (App Router, Server Actions, `src/` dir)
- **Tailwind CSS v4** — CSS-based config in `globals.css` (`@theme inline` block)
- **Zustand** — client stores in `src/store/`
- **Hosting**: **Vercel** (Next.js app + serverless API routes)
- **Database**: **Neon Postgres** via `@neondatabase/serverless` — driver in `src/lib/db/client.ts`
- **Anthropic SDK** — `claude-sonnet-4-6` in `/api/ai-extract`
- **Motion (Framer Motion v12+)** — flying letters, avatar states
- Fonts via Google Fonts CDN: **Space Mono** + **Plus Jakarta Sans**

## Architecture

```
src/
  app/
    office/             # Main game view (default via redirect from /)
    arcade/, graveyard/ # Stubs / ghost view
    api/
      ai-extract/       # Claude categorizer
      actions/          # CRUD tasks
      users/            # User profile
      sessions/         # Retro sessions
      votes/            # Voting
      db-init/          # One-shot schema apply (token-gated)
  components/
    layout/  Header, Sidebar
    game/    OfficeBackground, PixelAvatar, CollectionBoxes, FlyingLetters, ViewportScaler
    panels/  QuestLog (parchment scroll), ScrollOverlay
    chat/    BottomChatBar (category dropdown + submit → flying letter)
  store/
    useUserStore   # player profile, avatar state, gold/XP
    useTaskStore   # tasks CRUD + remote sync to /api/actions
    useGameStore   # phase, scroll modal, flying letters queue
  lib/
    db/
      client.ts        # neon() SQL client
      schema.sql       # Postgres schema (run via /api/db-init)
      queries.ts       # typed query helpers
    api/
      client.ts        # frontend fetch wrapper for /api/* routes
    figma-assets.ts    # Figma MCP asset URLs (icons, character portrait)
    useBackgroundRect  # converts image-space px → screen px for bg-office.png
  types/index.ts       # User, Task, Session, FlyingLetter, etc.
public/bg-office.png   # pixel-art isometric office scene (1376×768)
```

## Background coordinate system

`public/bg-office.png` is displayed with `object-fit: cover; object-position: center top`.
The three chests (GOOD / BAD / IMPROVE) live at image-space pixel coords:

```ts
CHEST_COORDS = {
  good:   { x: 845,  y: 330 },
  bad:    { x: 1005, y: 425 },
  better: { x: 1195, y: 515 },
}
```

`useBackgroundRect()` computes the live cover-scale + offsets so chests
and flying-letter targets stay aligned across viewport sizes. Use
`imgToScreen(x, y, rect)` to convert.

## Letter flight

1. User picks category in chat bar dropdown (GOOD / BAD / IMPROVE).
2. Submit → `spawnLetter({ fromX, fromY, category })` with random viewport coords.
3. Motion animates ✉️ for 3.2s with scale pop + tumble, lands on matching chest.
4. Task added to `useTaskStore` (local + best-effort `POST /api/actions`).

## DB bootstrap

Provision Neon via Vercel integration → `DATABASE_URL` is injected automatically.
Apply schema once:

```bash
curl -X POST $HOST/api/db-init -H "x-init-token: $INIT_TOKEN"
```

`schema.sql` is idempotent (`create table if not exists`).

## Env

Copy `.env.example` → `.env.local`. Required:
- `DATABASE_URL` — Neon pooled connection string
- `INIT_TOKEN` — random string, gates `/api/db-init`
- `ANTHROPIC_API_KEY` — Claude classifier (optional; fallback heuristic in chat bar)

## Realtime

Not yet wired. Plan: Ably / Pusher / Vercel KV pub-sub for presence + live retro phases.
