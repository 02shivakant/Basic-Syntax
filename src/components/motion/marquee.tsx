"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  direction?: "left" | "right";
  /** pixels per second */
  speed?: number;
  /** gap between items, in px */
  gap?: number;
  pauseOnHover?: boolean;
  fade?: boolean;
  className?: string;
};

const FADE = "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";

/** Pass enough items so one set is wider than the screen. */
export function Marquee({
  children,
  direction = "left",
  speed = 50,
  gap = 48,
  pauseOnHover = true,
  fade = true,
  className,
}: MarqueeProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const setRef = useRef<HTMLDivElement>(null);
  const factor = useRef(1);
  const target = useRef(1);

  useAnimationFrame((_, delta) => {
    const w = setRef.current?.offsetWidth ?? 0;
    if (reduce || !w) return;
    factor.current += (target.current - factor.current) * 0.08;
    const move = ((speed * Math.min(delta, 50)) / 1000) * factor.current * (direction === "left" ? -1 : 1);
    let next = x.get() + move;
    if (next <= -w) next += w;
    if (next > 0) next -= w;
    x.set(next);
  });

  const setStyle = { gap, paddingRight: gap };

  if (reduce) {
    return (
      <div className={cn("flex flex-wrap items-center justify-center", className)} style={{ gap }}>
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn("overflow-hidden", className)}
      style={fade ? { maskImage: FADE, WebkitMaskImage: FADE } : undefined}
      onMouseEnter={() => {
        if (pauseOnHover) target.current = 0;
      }}
      onMouseLeave={() => {
        target.current = 1;
      }}
    >
      <motion.div className="flex w-max" style={{ x }}>
        <div ref={setRef} className="flex shrink-0 items-center" style={setStyle}>
          {children}
        </div>
        <div aria-hidden className="flex shrink-0 items-center" style={setStyle}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}