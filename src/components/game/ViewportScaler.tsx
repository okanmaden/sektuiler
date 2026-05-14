"use client";
import { useEffect, useState, useRef } from "react";
import { OfficeBackground } from "@/components/game/OfficeBackground";

const DESIGN_W = 1280;
const DESIGN_H = 1024;

interface Props {
  children: React.ReactNode;
}

export function ViewportScaler({ children }: Props) {
  const [transform, setTransform] = useState({ scale: 1, x: 0, y: 0 });
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function recalc() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Scale UI canvas down to fit, with a bit of extra breathing room
      const scale = Math.min(vw / DESIGN_W, vh / DESIGN_H) * 0.88;
      const x = (vw - DESIGN_W * scale) / 2;
      const y = (vh - DESIGN_H * scale) / 2;
      setTransform({ scale, x, y });
    }
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  return (
    <div
      ref={outerRef}
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        background: "#131314",
      }}
    >
      {/* Background fills the FULL viewport — "further from table" effect */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <OfficeBackground />
      </div>

      {/* UI canvas — scaled down, centered, on top of background */}
      <div
        style={{
          position: "absolute",
          zIndex: 1,
          width: DESIGN_W,
          height: DESIGN_H,
          transformOrigin: "top left",
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
