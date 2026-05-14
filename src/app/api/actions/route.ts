import { NextRequest, NextResponse } from "next/server";
import { listActions, createAction } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id") ?? undefined;
  const tasks = await listActions(sessionId);
  return NextResponse.json({ tasks });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body?.title) return NextResponse.json({ error: "title required" }, { status: 400 });
  const task = await createAction(body);
  return NextResponse.json({ task }, { status: 201 });
}
