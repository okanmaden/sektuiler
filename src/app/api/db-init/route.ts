import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { sql } from "@/lib/db/client";

export const dynamic = "force-dynamic";

// POST /api/db-init — runs schema.sql idempotently. Protect with INIT_TOKEN env.
export async function POST(req: Request) {
  const token = req.headers.get("x-init-token");
  if (!process.env.INIT_TOKEN || token !== process.env.INIT_TOKEN) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const schemaPath = path.join(process.cwd(), "src", "lib", "db", "schema.sql");
  const schema = await readFile(schemaPath, "utf-8");
  // neon HTTP driver — run each statement separately
  const stmts = schema.split(/;\s*\n/).map((s) => s.trim()).filter(Boolean);
  for (const stmt of stmts) {
    await sql.query(stmt);
  }
  return NextResponse.json({ ok: true, applied: stmts.length });
}
