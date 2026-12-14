"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { readinessItems } from "@/data/placements";
import { cn } from "@/lib/utils";

const milestones: [number, string][] = [
  [0, "Let's begin. Tick everything you've already done."],
  [20, "Good start! Keep the momentum going."],
  [50, "Halfway there. You're building real strength."],
  [80, "Almost placement-ready. Polish the final details."],
  [100, "You're placement-ready! Time to apply with confidence."],
];

function messageFor(pct: number) {
  let msg = milestones[0][1];
  for (const [at, text] of milestones) if (pct >= at) msg = text;
  return msg;
}

const R = 52;

export function ReadinessChecklist() {
  const reduce = useReducedMotion();
  const total = readinessItems.length;
  const [checked, setChecked] = useState<boolean[]>(() => readinessItems.map(() => false));
  const done = checked.filter(Boolean).length;
  const pct = Math.round((done / total) * 100);

  const toggle = (i: number, v: boolean) => setChecked((prev) => prev.map((c, idx) => (idx === i ? v : c)));

  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Self-check"
        title={
          <>
            How <span className="gradient-text">placement-ready</span> are you?
          </>
        }
        description="Tick what you've already done. Your readiness score updates instantly."
      />

      <Reveal className="mt-12">
        <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
          <div className="glass flex flex-col items-center rounded-3xl p-8 text-center lg:sticky lg:top-28 lg:self-start">
            <div className="relative grid size-48 place-items-center">
              <svg
                viewBox="0 0 120 120"
                className={cn(
                  "absolute inset-0 -rotate-90 transition-[filter] duration-500",
                  pct === 100 && "drop-shadow-[0_0_16px_rgba(134,247,195,0.65)]",
                )}
                aria-hidden
              >
                <defs>
                  <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8ec5ff" />
                    <stop offset="50%" stopColor="#67e8f9" />
                    <stop offset="100%" stopColor="#86f7c3" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r={R}
                  fill="none"
                  stroke="url(#ring-grad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: pct / 100 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 18 }}
                />
              </svg>
              <div>
                <p className="font-heading text-5xl font-bold">
                  <span className="gradient-text">{pct}%</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {done} of {total} done
                </p>
              </div>
            </div>

            <div aria-live="polite" className="mt-6 min-h-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={messageFor(pct)}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="text-sm font-medium"
                >
                  {messageFor(pct)}
                </motion.p>
              </AnimatePresence>
            </div>

            <Button variant="ghost" size="sm" className="mt-4" onClick={() => setChecked(readinessItems.map(() => false))} disabled={done === 0}>
              <RotateCcw /> Reset
            </Button>
          </div>

          <ul className="glass divide-y divide-border rounded-3xl">
            {readinessItems.map((item, i) => {
              const id = `ready-${i}`;
              return (
                <li key={item}>
                  <label
                    htmlFor={id}
                    className="flex cursor-pointer items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03] sm:px-6"
                  >
                    <Checkbox id={id} checked={checked[i]} onCheckedChange={(v) => toggle(i, v === true)} className="size-5" />
                    <span
                      className={cn(
                        "text-sm transition-colors sm:text-base",
                        checked[i] ? "text-muted-foreground line-through" : "text-foreground",
                      )}
                    >
                      {item}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}