"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type Blob = {
  color: string;
  size: number;
  pos: CSSProperties;
  x: number[];
  y: number[];
  duration: number;
};

const BLOBS: Blob[] = [
  { color: "#8ec5ff", size: 560, pos: { top: "-15%", left: "-10%" }, x: [0, 80, -40, 0], y: [0, 50, 90, 0], duration: 24 },
  { color: "#86f7c3", size: 460, pos: { top: "5%", right: "-8%" }, x: [0, -70, 30, 0], y: [0, 80, 20, 0], duration: 28 },
  { color: "#67e8f9", size: 400, pos: { bottom: "-18%", left: "30%" }, x: [0, 60, -60, 0], y: [0, -60, -20, 0], duration: 26 },
];

type GradientBlobsProps = {
  className?: string;
  /** blob opacity, 0–1 */
  intensity?: number;
};

/** Place inside a `relative` section; content siblings should be `relative` too. */
export function GradientBlobs({ className, intensity = 0.14 }: GradientBlobsProps) {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[110px]"
          style={{ ...b.pos, width: b.size, height: b.size, background: b.color, opacity: intensity }}
          animate={reduce ? undefined : { x: b.x, y: b.y, scale: [1, 1.12, 0.95, 1] }}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}