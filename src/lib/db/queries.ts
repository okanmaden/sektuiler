import { sql } from "./client";
import type { User, Task, RetroSession } from "@/types";

// ───────── USERS ─────────
export async function getUserById(id: string): Promise<User | null> {
  const rows = (await sql`select * from users where id = ${id} limit 1`) as User[];
  return rows[0] ?? null;
}

export async function upsertUser(u: Partial<User> & { username: string }) {
  const rows = (await sql`
    insert into users (username, avatar_state, coordinates, gold, level, xp)
    values (${u.username}, ${u.avatar_state ?? "idle"}, ${JSON.stringify(u.coordinates ?? { x: 50, y: 60 })},
            ${u.gold ?? 0}, ${u.level ?? 1}, ${u.xp ?? 0})
    on conflict (username) do update set
      avatar_state = excluded.avatar_state,
      coordinates  = excluded.coordinates
    returning *
  `) as User[];
  return rows[0];
}

export async function updateUserState(
  id: string,
  patch: { avatar_state?: string; coordinates?: { x: number; y: number }; gold?: number; xp?: number; level?: number }
) {
  const rows = (await sql`
    update users set
      avatar_state = coalesce(${patch.avatar_state ?? null}, avatar_state),
      coordinates  = coalesce(${patch.coordinates ? JSON.stringify(patch.coordinates) : null}::jsonb, coordinates),
      gold         = coalesce(${patch.gold ?? null}, gold),
      xp           = coalesce(${patch.xp ?? null}, xp),
      level        = coalesce(${patch.level ?? null}, level)
    where id = ${id}
    returning *
  `) as User[];
  return rows[0];
}

// ───────── SESSIONS ─────────
export async function createSession(name: string, createdBy?: string) {
  const rows = (await sql`
    insert into sessions (name, created_by) values (${name}, ${createdBy ?? null})
    returning *
  `) as RetroSession[];
  return rows[0];
}

export async function getSession(id: string) {
  const rows = (await sql`select * from sessions where id = ${id} limit 1`) as RetroSession[];
  return rows[0] ?? null;
}

export async function setSessionPhase(id: string, phase: string) {
  await sql`update sessions set phase = ${phase} where id = ${id}`;
}

// ───────── ACTIONS ─────────
export async function listActions(sessionId?: string): Promise<Task[]> {
  if (sessionId) {
    return (await sql`select * from actions where session_id = ${sessionId} order by created_at desc`) as Task[];
  }
  return (await sql`select * from actions order by created_at desc limit 100`) as Task[];
}

export async function createAction(t: Partial<Task> & { title: string; session_id?: string }) {
  const rows = (await sql`
    insert into actions
      (session_id, title, description, status, category, sentiment, assignee_id, sprint_count, tags, xp_reward)
    values
      (${t.session_id ?? null}, ${t.title}, ${t.description ?? null},
       ${t.status ?? "todo"}, ${t.category ?? "good"}, ${t.sentiment ?? "positive"},
       ${t.assignee_id ?? null}, ${t.sprint_count ?? 0},
       ${t.tags ?? []}, ${t.xp_reward ?? 50})
    returning *
  `) as Task[];
  return rows[0];
}

export async function updateAction(id: string, patch: Partial<Task>) {
  const rows = (await sql`
    update actions set
      title       = coalesce(${patch.title ?? null}, title),
      description = coalesce(${patch.description ?? null}, description),
      status      = coalesce(${patch.status ?? null}, status),
      category    = coalesce(${patch.category ?? null}, category),
      assignee_id = coalesce(${patch.assignee_id ?? null}, assignee_id)
    where id = ${id}
    returning *
  `) as Task[];
  return rows[0];
}

export async function deleteAction(id: string) {
  await sql`delete from actions where id = ${id}`;
}

// ───────── VOTES ─────────
export async function castVote(actionId: string, userId: string, value: number) {
  await sql`
    insert into votes (action_id, user_id, value) values (${actionId}, ${userId}, ${value})
    on conflict (action_id, user_id) do update set value = excluded.value
  `;
}

export async function tallyVotes(actionId: string): Promise<number> {
  const rows = (await sql`
    select coalesce(sum(value), 0)::int as total from votes where action_id = ${actionId}
  `) as { total: number }[];
  return rows[0]?.total ?? 0;
}
