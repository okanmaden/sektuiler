"use client";
import { useGameStore } from "@/store/useGameStore";
import { useTaskStore } from "@/store/useTaskStore";
import type { Task } from "@/types";

function CategorySection({ title, tasks, emoji, color }: {
  title: string;
  tasks: Task[];
  emoji: string;
  color: string;
}) {
  return (
    <div className="mb-6">
      <h3
        className="text-sm font-bold mb-3 flex items-center gap-2"
        style={{ fontFamily: "'Space Mono', monospace", color }}
      >
        <span>{emoji}</span>
        {title} ({tasks.length})
      </h3>
      <div className="flex flex-col gap-2">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="px-3 py-2 rounded border text-sm"
            style={{
              background: `${color}15`,
              border: `1px solid ${color}40`,
              fontFamily: "'Space Mono', monospace",
              color: "#3e2723",
            }}
          >
            {t.title}
          </div>
        ))}
        {tasks.length === 0 && (
          <p className="text-xs text-[#8b5a2b] italic" style={{ fontFamily: "'Space Mono', monospace" }}>
            Nothing here yet...
          </p>
        )}
      </div>
    </div>
  );
}

export function ScrollOverlay() {
  const { isScrollOpen, closeScroll } = useGameStore();
  const { tasks, getByCategory } = useTaskStore();

  if (!isScrollOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="relative w-[700px] max-h-[80vh] rounded-sm overflow-hidden flex flex-col"
        style={{
          background: "#fdf5e6",
          border: "2px solid #d2b48c",
          boxShadow: "8px 8px 0px 0px black, 0px 0px 40px 10px rgba(255,215,0,0.3)",
        }}
      >
        {/* Rollers */}
        <div className="absolute top-0 left-[-10px] right-[-10px] h-4 rounded-full z-10 bg-[#8b5a2b] border-y border-[#5c3a21]" />
        <div className="absolute bottom-0 left-[-10px] right-[-10px] h-4 rounded-full z-10 bg-[#8b5a2b] border-y border-[#5c3a21]" />

        <div className="px-10 pt-8 pb-8 overflow-y-auto flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 border-b-2 border-dashed border-[#d2b48c] pb-4">
            <h2
              className="text-3xl font-bold text-[#5c3a21] tracking-widest uppercase"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              📜 PARCHMENT SCROLL
            </h2>
            <button
              onClick={closeScroll}
              className="text-[#8b5a2b] hover:text-[#5c3a21] text-2xl transition-colors"
            >
              ✕
            </button>
          </div>

          <p
            className="text-xs text-[#8b5a2b] mb-6 italic"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Sprint retro — {tasks.length} items gathered for review.
          </p>

          <CategorySection
            title="What Went Well"
            tasks={getByCategory("good")}
            emoji="✅"
            color="#0f6d00"
          />
          <CategorySection
            title="What Went Badly"
            tasks={getByCategory("bad")}
            emoji="❌"
            color="#7a1010"
          />
          <CategorySection
            title="Improvements"
            tasks={getByCategory("better")}
            emoji="💡"
            color="#705e00"
          />

          <div className="flex gap-3 pt-4 border-t border-dashed border-[#d2b48c]">
            <button
              onClick={closeScroll}
              className="flex-1 py-3 rounded text-sm font-bold"
              style={{
                fontFamily: "'Space Mono', monospace",
                background: "#e9c400",
                borderBottom: "4px solid #c5a600",
                color: "#705e00",
                boxShadow: "2px 2px 0px 0px black",
              }}
            >
              🖨️ Export Scroll (PDF)
            </button>
            <button
              onClick={closeScroll}
              className="px-6 py-3 rounded text-sm border-2 border-[#d2b48c] text-[#5c3a21] hover:bg-[#d2b48c]/20 transition-colors"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
