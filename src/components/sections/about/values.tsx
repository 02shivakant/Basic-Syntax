"use client";

import { motion, useReducedMotion } from "motion/react";
import { Eye, GraduationCap, HeartHandshake, MessageCircle, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Value = { icon: LucideIcon; title: string; front: string; back: string };

const values: Value[] = [
  { icon: GraduationCap, title: "Students first", front: "Every decision starts with the learner.", back: "If it doesn't help a student learn, grow or get hired, we don't do it." },
  { icon: ShieldCheck, title: "Honesty", front: "No inflated promises.", back: "We share real numbers and clear expectations, and we never guarantee outcomes we can't control." },
  { icon: Rocket, title: "Ship and learn", front: "Practice beats theory.", back: "Projects, mocks and live work teach faster than slides, so we build from day one." },
  { icon: MessageCircle, title: "Honest feedback", front: "Kind, direct, useful.", back: "We tell students what's working and what isn't, so they improve before the real interview." },
  { icon: HeartHandshake, title: "Support to the end", front: "We stay till you're placed.", back: "Mentors, doubt support and referrals continue until you land your offer." },
  { icon: Eye, title: "Own the outcome", front: "Accountable, always.", back: "We track results, learn from misses and keep raising the bar for every batch." },
];

const face = "absolute inset-0 flex flex-col justify-center rounded-2xl p-6 [backface-visibility:hidden]";

function FlipCard({ value }: { value: Value }) {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const Icon = value.icon;
  const canHover = () => window.matchMedia("(hover: hover)").matches;

  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => !canHover() && setFlipped((f) => !f)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setFlipped(true)}
      onBlur={() => setFlipped(false)}
      className="h-60 w-full rounded-2xl text-left [perspective:1000px]"
    >
      <motion.span
        className="relative block size-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className={cn(face, "glass")}>
          <span className="grid size-12 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
            <Icon className="size-6" />
          </span>
          <span className="mt-5 block font-heading text-xl font-semibold">{value.title}</span>
          <span className="mt-1.5 block text-sm text-muted-foreground">{value.front}</span>
        </span>
        <span className={cn(face, "border border-brand-cyan/40 bg-card")} style={{ transform: "rotateY(180deg)" }}>
          <span className="gradient-text font-heading text-lg font-semibold">{value.title}</span>
          <span className="mt-3 block text-sm leading-relaxed">{value.back}</span>
        </span>
      </motion.span>
    </button>
  );
}

export function Values() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="What we believe"
        title={
          <>
            Values we <span className="gradient-text">teach and live</span>
          </>
        }
        description="Hover or tap a card to flip it."
      />
      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {values.map((v) => (
          <RevealItem key={v.title}>
            <FlipCard value={v} />
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}