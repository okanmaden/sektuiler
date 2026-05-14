"use client";
import { useTaskStore } from "@/store/useTaskStore";
import { useGameStore } from "@/store/useGameStore";
import { ASSETS } from "@/lib/figma-assets";
import type { Task } from "@/types";

const TAG_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  "High XP":    { bg: "rgba(47,248,1,0.2)",   border: "rgba(47,248,1,0.3)",   text: "#0f6d00" },
  "Daily":      { bg: "rgba(19,19,20,0.1)",   border: "#d2b48c",              text: "#5c3a21" },
  "Main Quest": { bg: "rgba(233,196,0,0.2)",  border: "rgba(233,196,0,0.3)",  text: "#705e00" },
  "Side Quest": { bg: "rgba(100,149,237,0.2)",border: "rgba(100,149,237,0.3)",text: "#1a3a6e" },
  "Bug":        { bg: "rgba(255,80,80,0.15)", border: "rgba(255,80,80,0.3)",  text: "#7a1010" },
  "Process":    { bg: "rgba(180,90,255,0.15)",border: "rgba(180,90,255,0.3)", text: "#4a0080" },
};

function QuestItem({ task, onComplete }: { task: Task; onComplete: (id: string) => void }) {
  const { shreddingTaskId } = useGameStore();
  const isShredding = shreddingTaskId === task.id;
  const isDone = task.status === "done";

  return (
    <div
      className={`border-b border-dashed border-[#d2b48c] flex flex-col gap-[4px] items-start pb-[17px] pl-[24px] relative shrink-0 w-full ${isShredding ? "animate-shred" : ""}`}
    >
      {/* Checkbox */}
      {isDone ? (
        <div
          className="absolute left-0 top-[4px] rounded-[2px] border-2 border-[#8b5a2b] flex items-center justify-center"
          style={{ width: 16, height: 16, background: "#5c3a21" }}
        >
          <div className="relative" style={{ width: 9, height: 7 }}>
            <img alt="check" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.checkmarkIcon} />
          </div>
        </div>
      ) : (
        <button
          onClick={() => onComplete(task.id)}
          className="absolute left-0 top-[4px] rounded-[2px] border-2 border-[#8b5a2b] hover:bg-[#5c3a21]/20 transition-colors"
          style={{ width: 16, height: 16 }}
          aria-label="Complete"
        />
      )}

      {/* Title */}
      <div className={`shrink-0 w-full ${isDone ? "opacity-70" : ""}`}>
        <p
          className={`text-[16px] leading-[20px] w-full ${isDone ? "line-through [text-decoration-skip-ink:none] text-[#3e2723]" : "text-[#1a0a05]"}`}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800 }}
        >
          {task.title}
        </p>
      </div>

      {/* Description */}
      {task.description && (
        <div className={`shrink-0 w-full ${isDone ? "opacity-70" : ""}`}>
          <p
            className="text-[#2a160a] text-[12px] leading-[14px] w-full"
            style={{ fontFamily: "'Space Mono', monospace", fontWeight: 600 }}
          >
            {task.description}
          </p>
        </div>
      )}

      {/* Tags */}
      {!isDone && task.tags.length > 0 && (
        <div className="flex gap-[8px] items-start pt-[4px] shrink-0 w-full flex-wrap">
          {task.tags.map((tag) => {
            const s = TAG_STYLES[tag] ?? TAG_STYLES["Process"];
            return (
              <span
                key={tag}
                className="flex items-center px-[9px] rounded-[4px] text-[10px] leading-[16px] whitespace-nowrap"
                style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text, fontFamily: "'Space Mono', monospace", fontWeight: 700 }}
              >
                {tag}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function QuestLog() {
  const { tasks, completeTask } = useTaskStore();
  const { startShred, stopShred } = useGameStore();

  const handleComplete = (id: string) => {
    startShred(id);
    setTimeout(() => { completeTask(id); stopShred(); }, 500);
  };

  return (
    <div className="flex items-center justify-center"
      style={{ width: 329, height: 506 }}
    >
      <div style={{ transform: "rotate(1deg)" }}>
        {/* Figma: w-320 h-500 p-26 border-2 border-[#d2b48c] rounded-[2px] */}
        <div
          className="relative flex flex-col overflow-hidden rounded-[2px]"
          style={{
            width: 320,
            height: 500,
            padding: 26,
            border: "2px solid #d2b48c",
            boxShadow: "4px 4px 0px 0px black, 0px 0px 20px 5px rgba(255,215,0,0.4)",
          }}
        >
          {/* Parchment background — lighter, faded texture */}
          <div className="absolute inset-0 pointer-events-none rounded-[2px]" aria-hidden="true">
            <div className="absolute inset-0 rounded-[2px]" style={{ background: "#fff7e3" }} />
            <div className="absolute inset-0 overflow-hidden rounded-[2px] opacity-25">
              <img
                alt=""
                className="absolute left-0 top-0 max-w-none"
                style={{ width: "160%", height: "102.4%" }}
                src={ASSETS.scrollTexture}
              />
            </div>
          </div>

          {/* Wood roller top */}
          <div
            className="absolute top-0 rounded-full z-10"
            style={{ left: -10, right: -10, height: 16, background: "#8b5a2b", borderTop: "1px solid #5c3a21", borderBottom: "1px solid #5c3a21", boxShadow: "0px 1px 2px rgba(0,0,0,0.05)" }}
          />
          {/* Wood roller bottom */}
          <div
            className="absolute bottom-0 rounded-full z-10"
            style={{ left: -10, right: -10, height: 16, background: "#8b5a2b", borderTop: "1px solid #5c3a21", borderBottom: "1px solid #5c3a21", boxShadow: "0px 1px 2px rgba(0,0,0,0.05)" }}
          />

          {/* Header */}
          <div className="shrink-0 w-full mb-0 relative">
            <div className="flex flex-col items-start pb-[24px] pt-[8px] w-full">
              <div className="border-b-2 border-dashed border-[#d2b48c] flex items-center justify-between pb-[10px] w-full shrink-0">
                <div className="relative" style={{ width: 143, height: 31 }}>
                  <span
                    className="absolute left-0 text-[#1a0a05] text-[24px] leading-[31.2px] tracking-[1.2px] uppercase whitespace-nowrap"
                    style={{ fontFamily: "'Space Mono', monospace", fontWeight: 900, top: "50%", transform: "translateY(-50%)" }}
                  >
                    QUEST LOG
                  </span>
                </div>
                <div className="relative shrink-0" style={{ width: 22, height: 16 }}>
                  <img alt="book" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.bookIcon} />
                </div>
              </div>
            </div>
          </div>

          {/* Quest list */}
          <div className="flex-1 min-h-0 relative w-full">
            <div
              className="flex flex-col gap-[16px] items-start overflow-y-auto pr-[8px] w-full h-full quest-scroll-content"
            >
              {tasks.map((task) => (
                <QuestItem key={task.id} task={task} onComplete={handleComplete} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
