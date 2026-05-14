import { NextRequest, NextResponse } from "next/server";
import { castVote, tallyVotes } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { action_id, user_id, value = 1 } = await req.json();
  if (!action_id || !user_id) {
    return NextResponse.json({ error: "action_id and user_id required" }, { status: 400 });
  }
  await castVote(action_id, user_id, value);
  const total = await tallyVotes(action_id);
  return NextResponse.json({ total });
}
