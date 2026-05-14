---
description: "Use when creating or editing React components. Covers client/server component rules, Tailwind v4 tokens, and pixel-art design system."
applyTo: "src/components/**"
---

# Component Rules

- Game/interactive components must be Client Components (`"use client"`)
- Use Tailwind v4 theme tokens (e.g. `text-pixel-gold`, `bg-scroll-bg`, `font-pixel`)
- Don't hardcode hex colors — use CSS variables from `globals.css`
- Pixel UI text uses `font-pixel` (Space Mono), body text uses `font-body` (Plus Jakarta Sans)
- Animation classes are defined in `globals.css`: `.animate-sweat`, `.animate-panic`, `.animate-aura`, `.animate-shred`
- Use Motion (`motion` package) for interactive animations, CSS keyframes for ambient loops
