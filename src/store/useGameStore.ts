"use client";
import { create } from "zustand";
import type { TaskCategory } from "@/types";

type GamePhase = "input" | "review" | "vote" | "assign" | "complete";

export interface FlyingLetter {
  id: string;
  fromX: number;
  fromY: number;
  category: TaskCategory;
}

interface GameState {
  phase: GamePhase;
  isScrollOpen: boolean;
  isTyping: boolean;
  shreddingTaskId: string | null;
  isPrinting: boolean;
  sessionId: string | null;
  letters: FlyingLetter[];
  openScroll: () => void;
  closeScroll: () => void;
  setPhase: (p: GamePhase) => void;
  setTyping: (v: boolean) => void;
  startShred: (id: string) => void;
  stopShred: () => void;
  startPrint: () => void;
  stopPrint: () => void;
  setSessionId: (id: string) => void;
  spawnLetter: (l: Omit<FlyingLetter, "id">) => void;
  removeLetter: (id: string) => void;
}

export const useGameStore = create<GameState>((set) => ({
  phase: "input",
  isScrollOpen: false,
  isTyping: false,
  shreddingTaskId: null,
  isPrinting: false,
  sessionId: null,
  letters: [],
  openScroll: () => set({ isScrollOpen: true }),
  closeScroll: () => set({ isScrollOpen: false }),
  setPhase: (p) => set({ phase: p }),
  setTyping: (v) => set({ isTyping: v }),
  startShred: (id) => set({ shreddingTaskId: id }),
  stopShred: () => set({ shreddingTaskId: null }),
  startPrint: () => set({ isPrinting: true }),
  stopPrint: () => set({ isPrinting: false }),
  setSessionId: (id) => set({ sessionId: id }),
  spawnLetter: (l) =>
    set((s) => ({ letters: [...s.letters, { ...l, id: crypto.randomUUID() }] })),
  removeLetter: (id) =>
    set((s) => ({ letters: s.letters.filter((x) => x.id !== id) })),
}));
