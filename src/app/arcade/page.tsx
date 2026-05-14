"use client";
import { Header } from "@/components/layout/Header";

export default function ArcadePage() {
  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col" style={{ background: "#131314" }}>
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <h1
          className="text-[#ffd700] text-4xl font-bold"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          🕹️ Arcade
        </h1>
        <p
          className="text-[#d0c6ab]/60 text-sm"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          Coming soon — earn XP mini-games
        </p>
      </div>
    </div>
  );
}
