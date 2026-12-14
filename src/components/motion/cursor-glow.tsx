"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function CursorGlow({ size = 560 }: { size?: number }) {
  const reduce = useReducedMotion();
  const fine = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const enabled = fine && !reduce;

  const x = useMotionValue(-size);
  const y = useMotionValue(-size);
  const opacity = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX - size / 2);
      y.set(e.clientY - size / 2);
      opacity.set(1);
    };
    const leave = () => opacity.set(0);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [enabled, size, x, y, opacity]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30 rounded-full"
      style={{
        x: sx,
        y: sy,
        opacity,
        width: size,
        height: size,
        background:
          "radial-gradient(circle, rgba(142,197,255,0.10), rgba(134,247,195,0.04) 40%, transparent 70%)",
      }}
    />
  );
}