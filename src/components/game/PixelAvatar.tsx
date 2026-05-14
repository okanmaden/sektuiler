"use client";
import type { AvatarState } from "@/types";

interface Props {
  state: AvatarState;
  size?: number;
  className?: string;
}

const STATE_EMOJI: Record<AvatarState, string> = {
  idle: "🧑‍💻",
  typing: "⌨️",
  walking: "🚶",
  sweating: "😰",
  panicking: "😱",
  celebrating: "🎉",
  efficient: "⚡",
};

const STATE_ANIM: Record<AvatarState, string> = {
  idle: "",
  typing: "animate-pulse",
  walking: "",
  sweating: "animate-sweat",
  panicking: "animate-panic",
  celebrating: "animate-bounce",
  efficient: "animate-aura",
};

export function PixelAvatar({ state, size = 48, className = "" }: Props) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-full bg-[#353436] border-2 border-[#999077] ${STATE_ANIM[state]} ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: "2px 2px 0px 0px black",
      }}
    >
      <span style={{ fontSize: size * 0.55 }}>{STATE_EMOJI[state]}</span>

      {/* Typing bubble */}
      {state === "typing" && (
        <div
          className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg bg-[#131314] border border-white/20 flex gap-0.5 items-center animate-float"
          style={{ whiteSpace: "nowrap" }}
        >
          <span className="typing-dot text-[#d0c6ab] text-xs">•</span>
          <span className="typing-dot text-[#d0c6ab] text-xs">•</span>
          <span className="typing-dot text-[#d0c6ab] text-xs">•</span>
        </div>
      )}

      {/* Sweat drops */}
      {state === "sweating" && (
        <span className="absolute -right-1 top-1 text-xs animate-sweat">💧</span>
      )}
    </div>
  );
}
