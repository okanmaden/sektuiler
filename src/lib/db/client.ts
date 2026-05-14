import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let _sql: NeonQueryFunction<false, false> | null = null;

function getClient(): NeonQueryFunction<false, false> {
  if (_sql) return _sql;
  const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL not set");
  _sql = neon(url);
  return _sql;
}

// Tag-function proxy that defers neon() init until first call.
// Usage: await sql`select ...` — identical to direct neon()
export const sql = new Proxy(function () {} as unknown as NeonQueryFunction<false, false>, {
  apply(_t, _this, args: unknown[]) {
    const c = getClient();
    return (c as unknown as (...a: unknown[]) => unknown).apply(c, args);
  },
  get(_t, prop: string) {
    const c = getClient();
    return (c as unknown as Record<string, unknown>)[prop];
  },
}) as NeonQueryFunction<false, false>;
