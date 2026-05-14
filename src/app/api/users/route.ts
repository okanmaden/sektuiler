import { NextRequest, NextResponse } from "next/server";
import { upsertUser } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body?.username) return NextResponse.json({ error: "username required" }, { status: 400 });
  const user = await upsertUser(body);
  return NextResponse.json({ user }, { status: 201 });
}
