"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  radius?: number;
};

export function SpotlightCard({ children, className, radius = 260 }: SpotlightCardProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);

  const border = useMotionTemplate`radial-gradient(${radius}px circle at ${mx}px ${my}px, rgba(103,232,249,0.95), rgba(134,247,195,0.45) 45%, transparent 75%)`;
  const glow = useMotionTemplate`radial-gradient(${radius * 1.4}px circle at ${mx}px ${my}px, rgba(142,197,255,0.12), transparent 70%)`;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <div
      onPointerMove={reduce ? undefined : onMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-2xl border border-border bg-card/60",
        className,
      )}
    >
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
            style={{ background: glow }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
            style={{
              background: border,
              padding: 1,
              mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
            }}
          />
        </>
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}