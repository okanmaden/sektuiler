---
name: game-mechanics
description: "Implement or modify AetherRetro game mechanics: XP/gold rewards, task lifecycle, quest log, collection boxes, graveyard ghosts, shredder ritual, printer PDF export. Use for gamification features."
argument-hint: "Describe the game mechanic to build"
---

# Game Mechanics Skill

## When to Use
- Implementing XP/gold reward calculations
- Modifying task lifecycle (create → assign → complete → shred)
- Adding quest log features or new quest types
- Building the graveyard ghost system
- Implementing the printer/PDF export
- Adding new gamification elements

## Core Game Loop

```
1. User types retro note in BottomChatBar
2. Claude AI classifies → category + XP reward
3. Avatar walks to CollectionBox (Good/Bad/Better)
4. Task added to QuestLog
5. Task completion → Shredder animation → XP + Gold
6. Abandoned tasks (2+ sprints) → Graveyard ghosts
```

## Stores

| Store | File | Responsibility |
|-------|------|---------------|
| `useUserStore` | `src/store/useUserStore.ts` | Player profile, avatar state, gold, XP, level |
| `useTaskStore` | `src/store/useTaskStore.ts` | Task CRUD, filtering, abandoned detection |
| `useGameStore` | `src/store/useGameStore.ts` | UI phase, scroll state, shred/print actions |

## Task Lifecycle

```
todo → in_progress → done (shred) → removed
         ↓
    abandoned (2+ sprints) → graveyard ghost
```

## Visual Accountability Rules

| Condition | Avatar State | Effect |
|-----------|-------------|--------|
| `pending_tasks > 3` | `sweating` | Stress animation |
| Task due `< 24h` | `panicking` | Panic pacing |
| All tasks complete | `efficient` | Aura glow |
| Typing in chat | `typing` | Dots bubble |
| Post-submit | `walking` | Walks to box |

## Collection Box Coordinates (Image Space)

```ts
CHEST_COORDS = {
  good:   { x: 845,  y: 330 },
  bad:    { x: 1005, y: 425 },
  better: { x: 1195, y: 515 },
}
```

Use `useBackgroundRect()` + `imgToScreen()` to convert to viewport coords.

## Procedure

1. Identify which store(s) the mechanic touches
2. Read current store implementation
3. Check types in `src/types/index.ts`
4. Implement logic in store, wire to components
5. Add animations if needed (see `pixel-animation` skill)
