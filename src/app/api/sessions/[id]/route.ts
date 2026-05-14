import { NextRequest, NextResponse } from "next/server";
import { getSession, setSessionPhase } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const session = await getSession(id);
  if (!session) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ session });
}

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const { phase } = await req.json();
  if (!phase) return NextResponse.json({ error: "phase required" }, { status: 400 });
  await setSessionPhase(id, phase);
  return NextResponse.json({ ok: true });
}
