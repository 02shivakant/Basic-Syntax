"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** max rotation in degrees */
  max?: number;
  scale?: number;
};

const SPRING = { stiffness: 220, damping: 20, mass: 0.4 };

export function TiltCard({ children, className, max = 10, scale = 1.02 }: TiltCardProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), SPRING);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), SPRING);
  const s = useSpring(1, SPRING);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onEnter() {
    if (!reduce) s.set(scale);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
    s.set(1);
  }

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, scale: s, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}