"use client";

import { motion, useReducedMotion } from "motion/react";
import { Award, Code2 } from "lucide-react";
import type { ReactNode } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { cn } from "@/lib/utils";

const gradientBg = { background: "var(--gradient)" };

function BarsVisual() {
  const reduce = useReducedMotion();
  const bars = [
    ["Aptitude", 88],
    ["Coding", 94],
    ["Interview", 81],
  ] as const;

  return (
    <div className="flex h-full flex-col justify-center gap-3.5">
      {bars.map(([label, v], i) => (
        <div key={label}>
          <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
            <span>{label}</span>
            <span>{v}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full"
              style={gradientBg}
              initial={reduce ? { width: `${v}%` } : { width: 0 }}
              whileInView={{ width: `${v}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function RingVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="grid h-full place-items-center">
      <div className="relative grid size-28 place-items-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-dashed border-brand-cyan/50"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          {[0, 120, 240].map((deg) => (
            <span
              key={deg}
              className="absolute -ml-[5px] -mt-[5px] left-1/2 top-1/2 size-2.5 rounded-full bg-brand-green"
              style={{ transform: `rotate(${deg}deg) translateX(3.5rem)` }}
            />
          ))}
        </motion.div>
        <span className="grid size-14 place-items-center rounded-2xl text-[#06080c]" style={gradientBg}>
          <Code2 className="size-6" />
        </span>
      </div>
    </div>
  );
}

const mentors = [
  ["AK", "Senior Engineer", "Nexora"],
  ["RS", "Tech Lead", "Bytewave"],
  ["PM", "Hiring Manager", "CloudNest"],
  ["NJ", "DevOps Lead", "Quantix"],
] as const;

function MentorsVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {mentors.map(([initials, role, company], i) => (
        <motion.div
          key={initials}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i, duration: 0.5 }}
          className="flex items-center gap-3 rounded-xl border border-border bg-white/[0.04] p-3"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold text-[#06080c]" style={gradientBg}>
            {initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{role}</p>
            <p className="text-xs text-muted-foreground">{company}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function PulseVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="grid h-full place-content-center">
      <div className="grid grid-cols-6 gap-3">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className={cn("size-3 rounded-full", i % 5 === 0 ? "bg-brand-green" : "bg-brand-cyan")}
            animate={reduce ? { opacity: 0.7 } : { opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: (i % 6) * 0.2 + Math.floor(i / 6) * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}

function ChatVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 text-xs">
      <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-white/10 px-3 py-2">Stuck on recursion 😅</div>
      <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm px-3.5 py-3" style={gradientBg}>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-[#06080c]"
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
      <p className="text-[11px] text-muted-foreground">Mentor is typing…</p>
    </div>
  );
}

function CertVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="grid h-full place-items-center">
      <div className="relative w-44 overflow-hidden rounded-xl border border-border bg-white/[0.04] p-4 text-center">
        <Award className="mx-auto size-7 text-brand-green" />
        <p className="mt-2 font-heading text-[11px] font-semibold uppercase tracking-[0.2em]">Certificate</p>
        <div className="mx-auto mt-2 h-1.5 w-20 rounded-full bg-white/10" />
        <div className="mx-auto mt-1.5 h-1.5 w-14 rounded-full bg-white/10" />
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/15"
            animate={{ x: ["0%", "500%"] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
          />
        )}
      </div>
    </div>
  );
}

function Tile({ title, text, className, children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <RevealItem className={cn("h-full", className)}>
      <SpotlightCard className="h-full">
        <div className="flex h-full flex-col p-6">
          <div className="min-h-32 flex-1">{children}</div>
          <h3 className="mt-4 font-heading text-lg font-semibold">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </div>
      </SpotlightCard>
    </RevealItem>
  );
}

export function WhyChooseUs() {
  return (
    <section className="container py-20 sm:py-28">
      <SectionHeading
        eyebrow="Why Basic Syntax"
        title={
          <>
            Built around <span className="gradient-text">your outcome</span>, not just your attendance
          </>
        }
        description="Every part of the program exists for one reason: getting you hired."
      />

      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-4" stagger={0.08}>
        <Tile
          className="sm:col-span-2"
          title="Placement-first curriculum"
          text="Every module maps to what recruiters actually test: aptitude, coding and interviews."
        >
          <BarsVisual />
        </Tile>
        <Tile title="Real projects" text="Ship live projects that go straight into your portfolio.">
          <RingVisual />
        </Tile>
        <Tile
          className="lg:row-span-2"
          title="Mentors from industry"
          text="Learn from engineers and hiring managers who do this work every day."
        >
          <MentorsVisual />
        </Tile>
        <Tile title="Small, focused batches" text="Personal attention in every session, never lost in a crowd.">
          <PulseVisual />
        </Tile>
        <Tile title="Doubt support" text="Stuck late at night? Get unstuck fast with mentor help.">
          <ChatVisual />
        </Tile>
        <Tile title="Certificates & referrals" text="Recognised certificates plus referrals to our hiring partners.">
          <CertVisual />
        </Tile>
      </RevealStagger>
    </section>
  );
}