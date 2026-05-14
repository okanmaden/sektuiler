import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body?.name) return NextResponse.json({ error: "name required" }, { status: 400 });
  const session = await createSession(body.name, body.created_by);
  return NextResponse.json({ session }, { status: 201 });
}
