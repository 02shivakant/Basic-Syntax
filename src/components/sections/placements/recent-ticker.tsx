"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { recentPlacements, type RecentPlacement } from "@/data/placements";

const FADE = "linear-gradient(to bottom, transparent, #000 10%, #000 90%, transparent)";

function Item({ p }: { p: RecentPlacement }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-border bg-white/[0.04] p-3.5">
      <span
        className="grid size-11 shrink-0 place-items-center rounded-full text-xs font-bold text-[#06080c]"
        style={{ background: "var(--gradient)" }}
      >
        {p.name[0]}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">
          {p.name} <span className="font-normal text-muted-foreground">placed at</span>{" "}
          <span className="text-brand-cyan">{p.company}</span>
        </p>
        <p className="truncate text-xs text-muted-foreground">{p.role}</p>
      </div>
      <span className="shrink-0 text-xs text-muted-foreground">{p.when}</span>
    </li>
  );
}

export function RecentTicker() {
  const reduce = useReducedMotion();
  const y = useMotionValue(0);
  const setRef = useRef<HTMLUListElement>(null);
  const factor = useRef(1);
  const target = useRef(1);

  useAnimationFrame((_, delta) => {
    const h = setRef.current?.offsetHeight ?? 0;
    if (reduce || !h) return;
    factor.current += (target.current - factor.current) * 0.08;
    let next = y.get() - ((28 * Math.min(delta, 50)) / 1000) * factor.current;
    if (next <= -h) next += h;
    y.set(next);
  });

  const header = (
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-heading text-lg font-semibold">Recent placements</h3>
      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-green">
        <span className="size-1.5 animate-pulse rounded-full bg-brand-green" /> Live
      </span>
    </div>
  );

  if (reduce) {
    return (
      <div className="glass rounded-3xl p-5">
        {header}
        <ul className="space-y-3">
          {recentPlacements.slice(0, 6).map((p) => (
            <Item key={p.name} p={p} />
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div
      className="glass rounded-3xl p-5"
      onMouseEnter={() => {
        target.current = 0;
      }}
      onMouseLeave={() => {
        target.current = 1;
      }}
    >
      {header}
      <div className="h-[26rem] overflow-hidden" style={{ maskImage: FADE, WebkitMaskImage: FADE }}>
        <motion.div style={{ y }}>
          <ul ref={setRef} className="flex flex-col gap-3 pb-3">
            {recentPlacements.map((p) => (
              <Item key={p.name} p={p} />
            ))}
          </ul>
          <ul aria-hidden className="flex flex-col gap-3 pb-3">
            {recentPlacements.map((p) => (
              <Item key={p.name} p={p} />
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}