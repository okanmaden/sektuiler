---
description: "Use when creating or editing Zustand stores. Stores must be 'use client', never imported in Server Components, use immer pattern for nested updates."
applyTo: "src/store/**"
---

# Zustand Store Rules

- Always include `"use client"` directive at the top of store files
- Never import stores in Server Components or `layout.tsx`
- Use the `set` function for state updates
- Export typed hooks: `export const useXStore = create<XState>()(...)`
- Keep store logic minimal — complex calculations go in utility functions
- Task store syncs with `/api/actions` for persistence
