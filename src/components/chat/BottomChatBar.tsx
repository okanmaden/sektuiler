"use client";
import { useState, useRef, useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";
import { useUserStore } from "@/store/useUserStore";
import { useTaskStore } from "@/store/useTaskStore";
import { ASSETS } from "@/lib/figma-assets";
import type { Task, AIExtractResult, TaskCategory } from "@/types";

interface CategoryDef {
  value: TaskCategory;
  label: string;
  color: string;
  border: string;
  bg: string;
  emoji: string;
}

const CATEGORIES: CategoryDef[] = [
  { value: "good",   label: "GOOD",    color: "#ffd700", border: "#e9c400", bg: "rgba(255,215,0,0.15)",  emoji: "✨" },
  { value: "bad",    label: "BAD",     color: "#c084fc", border: "#7c3aed", bg: "rgba(192,132,252,0.15)",emoji: "💀" },
  { value: "better", label: "IMPROVE", color: "#cbd5e1", border: "#64748b", bg: "rgba(203,213,225,0.15)",emoji: "🔧" },
];

const PLACEHOLDERS: Record<TaskCategory, string> = {
  good:   "What went well? (Good)",
  bad:    "What went wrong? (Bad)",
  better: "What could improve? (Improve)",
};

export function BottomChatBar() {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<TaskCategory>("good");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const { setTyping, spawnLetter } = useGameStore();
  const { setAvatarState, user } = useUserStore();
  const { addTask } = useTaskStore();

  const selected = CATEGORIES.find((c) => c.value === category)!;

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return;
    function onClick(e: MouseEvent) {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [dropdownOpen]);

  const handleFocus = () => { setTyping(true); setAvatarState("typing"); };
  const handleBlur  = () => { if (!value) { setTyping(false); setAvatarState("idle"); } };

  const handleSubmit = async () => {
    if (!value.trim() || loading) return;
    const text = value.trim();
    setValue("");
    setLoading(true);
    setAvatarState("walking");

    // Letter spawns at random screen position, flies to user-picked chest
    const margin = 80;
    spawnLetter({
      fromX: margin + Math.random() * (window.innerWidth  - margin * 2),
      fromY: margin + Math.random() * (window.innerHeight - margin * 2),
      category,
    });

    // AI extract still runs for title/tags/xp — category overridden by user
    let result: Partial<AIExtractResult> = {};
    try {
      const res = await fetch("/api/ai-extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, hintCategory: category }),
      });
      if (res.ok) result = await res.json();
    } catch {
      // ignore
    }

    const task: Task = {
      id: crypto.randomUUID(),
      title: result.title ?? text.slice(0, 60),
      description: text,
      status: "todo",
      category, // user choice wins
      sentiment: result.sentiment ?? (category === "bad" ? "negative" : category === "better" ? "improvement" : "positive"),
      tags: result.tags ?? [],
      xp_reward: result.xp_reward ?? 50,
      sprint_count: 0,
      created_at: new Date().toISOString(),
      assignee_id: user.id,
    };
    addTask(task);
    // Best-effort remote persist (Neon/Vercel). Ignore failure — local copy is source of truth.
    fetch("/api/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: task.title,
        description: task.description,
        category: task.category,
        sentiment: task.sentiment,
        tags: task.tags,
        xp_reward: task.xp_reward,
        assignee_id: user.id,
      }),
    }).catch(() => {});

    setTimeout(() => setAvatarState("idle"), 1500);
    setLoading(false);
    setTyping(false);
  };

  const testFly = (cat: TaskCategory) => {
    const margin = 80;
    spawnLetter({
      fromX: margin + Math.random() * (window.innerWidth  - margin * 2),
      fromY: margin + Math.random() * (window.innerHeight - margin * 2),
      category: cat,
    });
  };

  return (
    <>
      {/* Dev test buttons */}
      {process.env.NODE_ENV !== "production" && (
        <div className="fixed top-20 right-4 z-[70] flex gap-2"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => testFly(c.value)}
              className="px-3 py-1 text-xs rounded border bg-black/70 transition-colors"
              style={{ borderColor: c.color, color: c.color }}
            >
              🧪 Fly {c.label}
            </button>
          ))}
        </div>
      )}

      <div
        ref={barRef}
        className="-translate-x-1/2 absolute flex items-center rounded-[9999px]"
        style={{
          bottom: 24,
          left: "50%",
          width: 600,
          paddingLeft: 14,
          paddingRight: 26,
          paddingTop: 14,
          paddingBottom: 14,
          background: "rgba(14,14,15,0.9)",
          border: "2px solid #4d4732",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          boxShadow: "0px 0px 20px 0px rgba(233,196,0,0.2)",
        }}
      >
        {/* Category dropdown */}
        <div ref={dropdownRef} className="relative shrink-0 mr-3">
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all hover:scale-105 active:scale-95"
            style={{
              fontFamily: "'Space Mono', monospace",
              background: selected.bg,
              borderColor: selected.border,
              color: selected.color,
              boxShadow: `0 0 8px ${selected.bg}`,
            }}
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
          >
            <span className="text-sm">{selected.emoji}</span>
            <span className="text-xs font-bold tracking-wider">{selected.label}</span>
            <span className="text-xs opacity-70">{dropdownOpen ? "▲" : "▼"}</span>
          </button>

          {/* Dropdown menu — opens UP since bar is at bottom */}
          {dropdownOpen && (
            <div
              className="absolute bottom-full left-0 mb-2 flex flex-col gap-1 p-1 rounded-lg z-[80]"
              style={{
                fontFamily: "'Space Mono', monospace",
                background: "rgba(14,14,15,0.95)",
                border: "2px solid #4d4732",
                backdropFilter: "blur(6px)",
                minWidth: 140,
                boxShadow: "4px 4px 0px 0px black",
              }}
              role="listbox"
            >
              {CATEGORIES.map((c) => {
                const active = c.value === category;
                return (
                  <button
                    key={c.value}
                    onClick={() => { setCategory(c.value); setDropdownOpen(false); inputRef.current?.focus(); }}
                    className="flex items-center gap-2 px-3 py-2 rounded transition-colors text-left"
                    style={{
                      background: active ? c.bg : "transparent",
                      border: `1px solid ${active ? c.border : "transparent"}`,
                      color: c.color,
                    }}
                    role="option"
                    aria-selected={active}
                  >
                    <span className="text-base">{c.emoji}</span>
                    <span className="text-xs font-bold tracking-wider">{c.label}</span>
                    {active && <span className="ml-auto text-xs">✓</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Chat icon */}
        <div className="relative shrink-0 mr-2" style={{ width: 24, height: 20 }}>
          <img
            alt="chat"
            className="absolute inset-0 w-full h-full object-contain"
            src={loading ? undefined : ASSETS.chatIcon}
            style={{ opacity: loading ? 0 : 1 }}
          />
          {loading && <span className="absolute inset-0 flex items-center justify-center text-[#d0c6ab] text-xs">⌛</span>}
        </div>

        {/* Input */}
        <div className="flex-1 min-w-0 relative">
          <div className="flex flex-col items-start overflow-hidden pt-[10px] pb-[10.59px] w-full">
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder={PLACEHOLDERS[category]}
              disabled={loading}
              className="bg-transparent outline-none w-full text-[16px] disabled:opacity-50"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                color: value ? "rgba(208,198,171,0.95)" : "rgba(208,198,171,0.5)",
              }}
            />
          </div>
        </div>

        {/* Send */}
        <div className="relative shrink-0 pl-[16px]">
          <button
            onClick={handleSubmit}
            disabled={!value.trim() || loading}
            className="flex items-center justify-center p-[8px] rounded-full disabled:opacity-30 transition-all hover:scale-110"
            style={{
              background: !value.trim() || loading ? "transparent" : selected.bg,
              border: `1px solid ${!value.trim() || loading ? "transparent" : selected.border}`,
            }}
            aria-label="Send"
          >
            <div className="relative" style={{ width: 19, height: 16 }}>
              <img alt="send" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.sendIcon} />
            </div>
          </button>
        </div>
      </div>
    </>
  );
}
