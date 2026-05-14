// Frontend REST client — talks to /api/* routes (Vercel-hosted, Neon Postgres backed)
import type { Task, User, RetroSession, TaskStatus, TaskCategory } from "@/types";

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

// ── Users ──
export const api = {
  // Users
  upsertUser: (body: Partial<User> & { username: string }) =>
    http<{ user: User }>("/api/users", { method: "POST", body: JSON.stringify(body) }),
  getUser: (id: string) => http<{ user: User }>(`/api/users/${id}`),
  updateUser: (id: string, patch: Partial<User>) =>
    http<{ user: User }>(`/api/users/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),

  // Sessions
  createSession: (name: string, created_by?: string) =>
    http<{ session: RetroSession }>("/api/sessions", {
      method: "POST",
      body: JSON.stringify({ name, created_by }),
    }),
  getSession: (id: string) => http<{ session: RetroSession }>(`/api/sessions/${id}`),
  setPhase: (id: string, phase: string) =>
    http<{ ok: boolean }>(`/api/sessions/${id}`, { method: "PATCH", body: JSON.stringify({ phase }) }),

  // Actions
  listActions: (session_id?: string) =>
    http<{ tasks: Task[] }>(`/api/actions${session_id ? `?session_id=${session_id}` : ""}`),
  createAction: (body: Partial<Task> & { title: string }) =>
    http<{ task: Task }>("/api/actions", { method: "POST", body: JSON.stringify(body) }),
  updateAction: (id: string, patch: Partial<Task>) =>
    http<{ task: Task }>(`/api/actions/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
  deleteAction: (id: string) =>
    http<{ ok: boolean }>(`/api/actions/${id}`, { method: "DELETE" }),
  setActionStatus: (id: string, status: TaskStatus) =>
    http<{ task: Task }>(`/api/actions/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  setActionCategory: (id: string, category: TaskCategory) =>
    http<{ task: Task }>(`/api/actions/${id}`, { method: "PATCH", body: JSON.stringify({ category }) }),

  // Votes
  vote: (action_id: string, user_id: string, value = 1) =>
    http<{ total: number }>("/api/votes", {
      method: "POST",
      body: JSON.stringify({ action_id, user_id, value }),
    }),
};
