"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { BookOpen, Briefcase, Code2, Rocket, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Step = { icon: LucideIcon; title: string; text: string; points: string[]; color: string };

const steps: Step[] = [
  {
    icon: BookOpen,
    title: "Learn",
    text: "Build strong fundamentals with structured, mentor-led classes.",
    points: ["Live + recorded sessions", "Curated roadmap"],
    color: "#8ec5ff",
  },
  {
    icon: Code2,
    title: "Practice",
    text: "Turn concepts into skill through projects, assignments and mock tests.",
    points: ["Hands-on projects", "Weekly assessments"],
    color: "#67e8f9",
  },
  {
    icon: Briefcase,
    title: "Intern",
    text: "Work on live projects with industry mentors and earn real experience.",
    points: ["Live projects", "Certificate + LOR"],
    color: "#7df2d8",
  },
  {
    icon: Rocket,
    title: "Get Placed",
    text: "Resume polish, mock interviews and referrals until you land the offer.",
    points: ["Mock interviews", "Referrals & drives"],
    color: "#86f7c3",
  },
];

function Node({ step, progress, at }: { step: Step; progress: MotionValue<number>; at: number }) {
  const lit = useTransform(progress, [at - 0.06, at], [0, 1]);
  const pop = useTransform(lit, [0, 1], [0.6, 1]);
  const Icon = step.icon;

  return (
    <span className="absolute left-5 top-6 z-10 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-border bg-background text-muted-foreground lg:left-1/2">
      <Icon className="size-5" />
      <motion.span
        aria-hidden
        className="absolute inset-0 grid place-items-center rounded-full text-[#06080c]"
        style={{ opacity: lit, scale: pop, background: step.color, boxShadow: `0 0 28px ${step.color}aa` }}
      >
        <Icon className="size-5" />
      </motion.span>
    </span>
  );
}

export function JourneyTimeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const progress = useTransform(spring, (v) => (reduce ? 1 : v));

  return (
    <section className="container py-20 sm:py-28">
      <SectionHeading
        eyebrow="Your journey"
        title={
          <>
            From first line of code to <span className="gradient-text">first day at work</span>
          </>
        }
        description="A clear four-stage path, so you always know what's next."
      />

      <ol ref={ref} className="relative mt-16 space-y-10 lg:space-y-16">
        <div aria-hidden className="absolute bottom-0 left-5 top-0 w-0.5 -translate-x-1/2 bg-white/10 lg:left-1/2" />
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-5 top-0 w-0.5 origin-top -translate-x-1/2 lg:left-1/2"
          style={{ scaleY: progress, background: "linear-gradient(to bottom, #8ec5ff, #67e8f9, #86f7c3)" }}
        />

        {steps.map((step, i) => {
          const odd = i % 2 === 1;
          return (
            <li key={step.title} className="relative pl-16 lg:grid lg:grid-cols-2 lg:pl-0">
              <Node step={step} progress={progress} at={0.1 + (i / (steps.length - 1)) * 0.8} />
              <Reveal
                direction={odd ? "right" : "left"}
                className={cn("lg:pr-16", odd && "lg:col-start-2 lg:pl-16 lg:pr-0")}
              >
                <div className="glass rounded-2xl p-6 sm:p-7">
                  <p className="font-mono text-xs text-muted-foreground">Step 0{i + 1}</p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold" style={{ color: step.color }}>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{step.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {step.points.map((p) => (
                      <li key={p} className="rounded-full border border-border bg-white/5 px-3 py-1 text-xs">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}