# AetherRetro — Copilot Instructions

## Project Overview
AetherRetro is a pixel-RPG retrospective engine built with Next.js 16 (App Router), Tailwind CSS v4, Zustand, Supabase v3, and Anthropic Claude AI.

## Architecture Rules
- All Zustand stores (`src/store/`) are `"use client"` — never import in Server Components.
- API routes live under `src/app/api/`. AI classification uses `/api/ai-extract` with `claude-sonnet-4-6`.
- Tailwind v4 config is CSS-based in `src/app/globals.css` using `@theme inline` block.
- Fonts loaded via Google Fonts CDN: Space Mono (pixel UI) + Plus Jakarta Sans (body).

## Key Patterns
- Avatar state drives CSS animations: `.animate-sweat`, `.animate-panic`, `.animate-aura`, `.animate-shred`.
- Task lifecycle: create → addTask (Zustand) → avatar walks → XP reward → shred on completion.
- Color tokens: `--pixel-gold`, `--pixel-dark`, `--scroll-bg`, `--scroll-border`.

## Commands
```bash
npm run dev       # Dev server on localhost:3000
npm run build     # Production build
npm run lint      # ESLint
```

## Environment
Required env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ANTHROPIC_API_KEY`.
See `.env.example` for template.

## File Structure
- `src/app/office/` — Main game view
- `src/components/game/` — PixelAvatar, OfficeBackground, CollectionBoxes
- `src/components/chat/` — BottomChatBar (AI-powered input)
- `src/store/` — useUserStore, useTaskStore, useGameStore
- `src/lib/supabase/` — Browser and server Supabase clients
- `src/types/index.ts` — Shared TypeScript interfaces
