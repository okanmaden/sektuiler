"use client";
import { create } from "zustand";
import { api } from "@/lib/api/client";
import type { Task, TaskCategory, TaskStatus } from "@/types";

interface TaskState {
  tasks: Task[];
  remote: boolean; // true if backed by Neon/Vercel API
  addTask: (t: Task) => void;
  addTaskRemote: (t: Partial<Task> & { title: string }) => Promise<Task>;
  updateTask: (id: string, updates: Partial<Task>) => void;
  completeTask: (id: string) => Promise<void>;
  setTasks: (tasks: Task[]) => void;
  refreshFromRemote: (sessionId?: string) => Promise<void>;
  getByCategory: (cat: TaskCategory) => Task[];
  getAbandoned: () => Task[];
  getPending: () => Task[];
}

const MOCK_TASKS: Task[] = [
  {
    id: "1",
    title: "Defeat the Inbox Monster",
    description: "Respond to 5 critical emails.",
    status: "todo",
    category: "good",
    sentiment: "positive",
    tags: ["High XP", "Daily"],
    xp_reward: 150,
    sprint_count: 0,
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Design System Update",
    description: "Add new color tokens.",
    status: "done",
    category: "better",
    sentiment: "improvement",
    tags: [],
    xp_reward: 80,
    sprint_count: 0,
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Summon Weekly Report",
    description: "Compile stats for Friday meeting.",
    status: "todo",
    category: "good",
    sentiment: "positive",
    tags: ["Main Quest"],
    xp_reward: 200,
    sprint_count: 0,
    created_at: new Date().toISOString(),
  },
];

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: MOCK_TASKS,
  remote: false,

  addTask: (t) => set((s) => ({ tasks: [...s.tasks, t] })),

  addTaskRemote: async (t) => {
    const { task } = await api.createAction(t);
    set((s) => ({ tasks: [task, ...s.tasks], remote: true }));
    return task;
  },

  updateTask: (id, updates) =>
    set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)) })),

  completeTask: async (id) => {
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, status: "done" as TaskStatus } : t)),
    }));
    if (get().remote) {
      try { await api.setActionStatus(id, "done"); } catch {}
    }
  },

  setTasks: (tasks) => set({ tasks }),

  refreshFromRemote: async (sessionId) => {
    try {
      const { tasks } = await api.listActions(sessionId);
      set({ tasks, remote: true });
    } catch {
      // ignore — stay in local mode
    }
  },

  getByCategory: (cat) => get().tasks.filter((t) => t.category === cat),
  getAbandoned: () => get().tasks.filter((t) => t.sprint_count >= 2 && t.status !== "done"),
  getPending: () => get().tasks.filter((t) => t.status !== "done"),
}));
