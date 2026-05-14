"use client";
import { motion, AnimatePresence } from "motion/react";
import { useGameStore, type FlyingLetter } from "@/store/useGameStore";
import { useBackgroundRect, imgToScreen, CHEST_COORDS } from "@/lib/useBackgroundRect";

function Letter({ data, onDone }: { data: FlyingLetter; onDone: () => void }) {
  const rect = useBackgroundRect();
  const imgCoord = CHEST_COORDS[data.category];
  const target = imgToScreen(imgCoord.x, imgCoord.y, rect);

  return (
    <motion.div
      key={data.id}
      initial={{ x: data.fromX, y: data.fromY, opacity: 0, scale: 1.2, rotate: -10 }}
      animate={{
        x: target.x,
        y: target.y,
        opacity: [0, 1, 1, 1, 0],
        scale: [1.2, 2.8, 2.4, 2.0, 0.6],
        rotate: [-10, 20, -10, 15, 30],
      }}
      transition={{
        duration: 3.2,
        ease: "easeInOut",
        opacity: { times: [0, 0.1, 0.5, 0.9, 1] },
        scale:   { times: [0, 0.2, 0.5, 0.85, 1] },
        rotate:  { times: [0, 0.2, 0.5, 0.85, 1] },
      }}
      onAnimationComplete={onDone}
      className="fixed text-[72px] pointer-events-none z-[60] select-none"
      style={{
        top: 0,
        left: 0,
        translateX: "-50%",
        translateY: "-50%",
        filter: "drop-shadow(0 0 16px rgba(255,215,0,0.8)) drop-shadow(0 0 4px rgba(0,0,0,0.6))",
      }}
    >
      ✉️
    </motion.div>
  );
}

export function FlyingLetters() {
  const { letters, removeLetter } = useGameStore();
  return (
    <AnimatePresence>
      {letters.map((l) => (
        <Letter key={l.id} data={l} onDone={() => removeLetter(l.id)} />
      ))}
    </AnimatePresence>
  );
}
