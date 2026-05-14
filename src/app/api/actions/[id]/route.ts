import { NextRequest, NextResponse } from "next/server";
import { updateAction, deleteAction } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const patch = await req.json();
  const task = await updateAction(id, patch);
  return NextResponse.json({ task });
}

export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  await deleteAction(id);
  return NextResponse.json({ ok: true });
}
