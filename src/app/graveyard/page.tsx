"use client";
import { Header } from "@/components/layout/Header";
import { useTaskStore } from "@/store/useTaskStore";

export default function GraveyardPage() {
  const { getAbandoned } = useTaskStore();
  const ghosts = getAbandoned();

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col" style={{ background: "#0a0a0b" }}>
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
        <h1
          className="text-[#d0c6ab] text-4xl font-bold text-center"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          🪦 The Graveyard
        </h1>
        <p
          className="text-[#d0c6ab]/50 text-sm text-center"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          Tasks abandoned for &gt;2 sprints haunt this place.
        </p>
        {ghosts.length === 0 ? (
          <p className="text-[#d0c6ab]/30 italic" style={{ fontFamily: "'Space Mono', monospace" }}>
            No ghosts yet. Keep completing your tasks!
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-6 max-w-2xl">
            {ghosts.map((t) => (
              <div
                key={t.id}
                className="flex flex-col items-center gap-2 animate-ghost"
              >
                <span className="text-5xl">👻</span>
                <p
                  className="text-center text-xs text-[#d0c6ab]/60"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  {t.title}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
