"use client";
import { create } from "zustand";
import type { User, AvatarState } from "@/types";

interface UserState {
  user: User;
  setUser: (u: Partial<User>) => void;
  setAvatarState: (s: AvatarState) => void;
  setCoordinates: (x: number, y: number) => void;
  addGold: (amount: number) => void;
  addXP: (amount: number) => void;
}

const defaultUser: User = {
  id: "local-user",
  username: "Architect",
  avatar_state: "idle",
  coordinates: { x: 50, y: 60 },
  gold: 1250,
  level: 42,
  xp: 8750,
  pending_tasks_count: 2,
};

export const useUserStore = create<UserState>((set) => ({
  user: defaultUser,
  setUser: (u) => set((s) => ({ user: { ...s.user, ...u } })),
  setAvatarState: (s) => set((state) => ({ user: { ...state.user, avatar_state: s } })),
  setCoordinates: (x, y) =>
    set((s) => ({ user: { ...s.user, coordinates: { x, y } } })),
  addGold: (amount) =>
    set((s) => ({ user: { ...s.user, gold: s.user.gold + amount } })),
  addXP: (amount) =>
    set((s) => ({ user: { ...s.user, xp: s.user.xp + amount } })),
}));
