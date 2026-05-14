---
name: pixel-animation
description: "Create or modify pixel-art CSS animations for AetherRetro avatars and game elements. Use when adding new avatar states, keyframe animations, shredder effects, flying letters, or visual feedback."
argument-hint: "Describe the animation to create"
---

# Pixel Animation Skill

## When to Use
- Adding new avatar state animations
- Creating CSS keyframe effects for game elements
- Modifying existing animations (sweat, panic, aura, shred)
- Building Motion (Framer Motion) based interactive animations

## Existing Animations

All CSS animations are in `src/app/globals.css`:

| Class | Keyframe | Duration | Use |
|-------|----------|----------|-----|
| `.animate-sweat` | `sweat` | 0.6s infinite | Avatar sweating (>3 pending tasks) |
| `.animate-panic` | `panic-pace` | 0.3s infinite | Avatar pacing (task due <24h) |
| `.animate-aura` | `aura-glow` | 1.5s infinite | Efficiency glow (all tasks done) |
| `.animate-shred` | `shred` | 0.5s forwards | Task completion shredder |
| `.animate-float` | `float-bubble` | 1.5s infinite | Chat bubble float |

## Avatar States → Animations

Defined in `src/types/index.ts`:
```ts
type AvatarState = "idle" | "typing" | "walking" | "sweating" | "panicking" | "celebrating" | "efficient"
```

State is managed in `src/store/useUserStore.ts` and applied in `src/components/game/PixelAvatar.tsx`.

## Procedure

1. Read current animations: `src/app/globals.css`
2. Check avatar component: `src/components/game/PixelAvatar.tsx`
3. If new state needed, add to `AvatarState` type in `src/types/index.ts`
4. Create `@keyframes` in `globals.css`
5. Add corresponding `.animate-*` class
6. Wire state → class mapping in `PixelAvatar.tsx`

## Design Rules

- Use `transform` and `opacity` for performance (GPU-composited)
- Keep pixel-art aesthetic: discrete steps over smooth curves where appropriate
- Match existing timing: quick feedback (0.3-0.6s), ambient loops (1-2s)
- Use `image-rendering: pixelated` for scaled pixel elements
