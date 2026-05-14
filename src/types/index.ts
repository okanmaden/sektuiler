export type TaskStatus = "todo" | "in_progress" | "done" | "abandoned";
export type TaskCategory = "good" | "bad" | "better";
export type TaskSentiment = "positive" | "negative" | "improvement";

export interface User {
  id: string;
  username: string;
  avatar_state: AvatarState;
  coordinates: { x: number; y: number };
  gold: number;
  level: number;
  xp: number;
  pending_tasks_count: number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  category: TaskCategory;
  sentiment: TaskSentiment;
  assignee_id?: string;
  due_date?: string;
  created_at: string;
  sprint_count: number;
  tags: string[];
  xp_reward: number;
}

export interface RetroSession {
  id: string;
  name: string;
  phase: "input" | "review" | "vote" | "assign" | "complete";
  created_by: string;
  created_at: string;
  timer_end?: string;
}

export type AvatarState =
  | "idle"
  | "typing"
  | "walking"
  | "sweating"
  | "panicking"
  | "celebrating"
  | "efficient";

export interface CollectionBox {
  type: TaskCategory;
  label: string;
  color: string;
  position: { x: number; y: number };
}

export interface Presence {
  user_id: string;
  username: string;
  avatar_state: AvatarState;
  coordinates: { x: number; y: number };
  online_at: string;
}

export interface AIExtractResult {
  category: TaskCategory;
  sentiment: TaskSentiment;
  title: string;
  tags: string[];
  xp_reward: number;
}

export interface QuestItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  type: "daily" | "weekly" | "main";
}
