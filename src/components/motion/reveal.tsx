"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

export type RevealDirection = "up" | "left" | "right" | "zoom";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "-80px" } as const;
const SHOWN = { opacity: 1, x: 0, y: 0, scale: 1 };

function offset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "left":
      return { opacity: 0, x: -distance };
    case "right":
      return { opacity: 0, x: distance };
    case "zoom":
      return { opacity: 0, scale: 0.92 };
    default:
      return { opacity: 0, y: distance };
  }
}

type RevealProps = {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  distance?: number;
  duration?: number;
  className?: string;
};

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  distance = 28,
  duration = 0.7,
  className,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={offset(direction, distance)}
      whileInView={SHOWN}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
};

/** Wrap a group; every direct child should be a <RevealItem>. */
export function RevealStagger({ children, stagger = 0.1, delay = 0, className }: StaggerProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

type ItemProps = {
  children: ReactNode;
  direction?: RevealDirection;
  distance?: number;
  className?: string;
};

export function RevealItem({ children, direction = "up", distance = 28, className }: ItemProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const variants: Variants = {
    hidden: offset(direction, distance),
    show: { ...SHOWN, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}