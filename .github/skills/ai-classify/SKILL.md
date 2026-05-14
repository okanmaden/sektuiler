---
name: ai-classify
description: "Classify retrospective notes using Claude AI. Use when testing, debugging, or extending the /api/ai-extract endpoint, prompt engineering for retro note categorization, or adding new AI features."
argument-hint: "Describe the AI task or issue"
---

# AI Classification Skill

## When to Use
- Testing or debugging `/api/ai-extract` endpoint
- Modifying the Claude system prompt for better classification
- Adding new AI-powered features (auto-assign, summarize, PDF generation)
- Prompt engineering for retro note analysis

## Architecture

```
BottomChatBar → POST /api/ai-extract → Claude claude-sonnet-4-6 → AIExtractResult
```

### Current System Prompt

Located in `src/app/api/ai-extract/route.ts`:

```
You are AetherRetro's action classifier. Given a retrospective note, extract:
- category: "good" | "bad" | "better"
- sentiment: "positive" | "negative" | "improvement"
- title: concise title (max 8 words)
- tags: 1-3 relevant tags
- xp_reward: integer 30-250 based on complexity
```

### Response Type

Defined in `src/types/index.ts` as `AIExtractResult`:
```ts
{ category, sentiment, title, tags: string[], xp_reward: number }
```

## Procedure

1. Read the current route: `src/app/api/ai-extract/route.ts`
2. Check the type definition: `src/types/index.ts` → `AIExtractResult`
3. Modify the system prompt or add tool_use as needed
4. Test with: `curl -X POST http://localhost:3000/api/ai-extract -H "Content-Type: application/json" -d '{"text":"Sprint planning was great this week"}'`

## Guidelines

- Always return valid JSON from Claude — no markdown wrapping
- Keep `max_tokens` low (256) for fast classification
- Validate parsed JSON matches `AIExtractResult` shape
- Use `claude-sonnet-4-6` for cost/speed balance
