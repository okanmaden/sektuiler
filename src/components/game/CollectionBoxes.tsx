"use client";
import { useBackgroundRect, imgToScreen, CHEST_COORDS } from "@/lib/useBackgroundRect";

const CHESTS = [
  { key: "good"   as const, label: "Good",    glow: "rgba(255,215,0,0.7)" },
  { key: "bad"    as const, label: "Bad",     glow: "rgba(160,32,240,0.7)" },
  { key: "better" as const, label: "Improve", glow: "rgba(148,163,184,0.6)" },
];

export function CollectionBoxes() {
  const rect = useBackgroundRect();

  return (
    <>
      {CHESTS.map((c) => {
        const pos = imgToScreen(CHEST_COORDS[c.key].x, CHEST_COORDS[c.key].y, rect);
        const size = 80 * rect.scale; // hit target scales with image
        return (
          <button
            key={c.key}
            aria-label={c.label}
            className="absolute rounded transition-all hover:scale-110 active:scale-95"
            style={{
              left: pos.x,
              top: pos.y,
              width: size,
              height: size,
              transform: "translate(-50%, -50%)",
              boxShadow: "inset 0 0 0 2px transparent",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `inset 0 0 24px ${c.glow}, 0 0 12px ${c.glow}`)}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "inset 0 0 0 2px transparent")}
          />
        );
      })}
    </>
  );
}
