import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { AIExtractResult } from "@/types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are AetherRetro's action classifier. Given a retrospective note, extract:
- category: "good" (what went well), "bad" (what didn't), or "better" (improvement idea)
- sentiment: "positive", "negative", or "improvement"
- title: concise title (max 8 words)
- tags: 1-3 relevant tags (e.g. "High XP", "Daily", "Main Quest", "Side Quest", "Bug", "Process")
- xp_reward: integer 30-250 based on complexity

Respond with valid JSON only. No markdown, no explanation.`;

export async function POST(req: NextRequest) {
  const { text } = await req.json();
  if (!text?.trim()) {
    return NextResponse.json({ error: "Empty text" }, { status: 400 });
  }

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 256,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: text }],
  });

  const raw = (message.content[0] as { type: string; text: string }).text;

  let result: AIExtractResult;
  try {
    result = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Parse failed", raw }, { status: 500 });
  }

  return NextResponse.json(result);
}
