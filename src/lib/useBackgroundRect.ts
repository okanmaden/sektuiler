"use client";
import { useEffect, useState } from "react";

// Source image: public/bg-office.png is 1376×768 displayed with
// object-fit: cover; object-position: center top
export const BG_IMG_W = 1376;
export const BG_IMG_H = 768;

// Chest centers in image-space pixels
export const CHEST_COORDS = {
  good:   { x: 845, y: 330 },
  bad:    { x: 1005, y: 425 },
  better: { x: 1195, y: 515 },
} as const;

interface ImageRect { scale: number; offsetX: number; offsetY: number; }

export function useBackgroundRect(): ImageRect {
  const [rect, setRect] = useState<ImageRect>({ scale: 1, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    function compute() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // object-fit: cover → max scale fills the container
      const scale = Math.max(vw / BG_IMG_W, vh / BG_IMG_H);
      const displayW = BG_IMG_W * scale;
      const displayH = BG_IMG_H * scale;
      // object-position: center top
      const offsetX = (vw - displayW) / 2;
      const offsetY = 0;
      setRect({ scale, offsetX, offsetY });
    }
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return rect;
}

// Convert image-space (px) → screen-space (px)
export function imgToScreen(
  imgX: number,
  imgY: number,
  rect: ImageRect
): { x: number; y: number } {
  return {
    x: imgX * rect.scale + rect.offsetX,
    y: imgY * rect.scale + rect.offsetY,
  };
}
