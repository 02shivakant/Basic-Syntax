"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Check, Trophy, Video } from "lucide-react";
import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";
import { CountUp } from "@/components/motion/count-up";
import { GradientBlobs } from "@/components/motion/gradient-blobs";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal } from "@/components/motion/reveal";
import { TypingWords } from "@/components/motion/typing-words";
import { buttonVariants } from "@/components/ui/button";
import { ctaLink } from "@/data/site";
import { cn } from "@/lib/utils";

const perks = ["Industry trainers", "Live projects", "Placement support"];
const skills = [
  ["Communication", 85],
  ["Problem solving", 72],
  ["Confidence", 90],
] as const;
const mentors = [
  { initials: "AK", bg: "bg-brand-blue" },
  { initials: "RS", bg: "bg-brand-cyan" },
  { initials: "PM", bg: "bg-brand-green" },
  { initials: "NJ", bg: "bg-white" },
];

type FloatingProps = {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  reduce: boolean;
  className?: string;
  floatY?: number;
  duration?: number;
  delay?: number;
  children: ReactNode;
};

function Floating({ mx, my, depth, reduce, className, floatY = 10, duration = 6, delay = 0, children }: FloatingProps) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(my, [-0.5, 0.5], [-depth, depth]);

  return (
    <motion.div className={cn("absolute", className)} style={reduce ? undefined : { x, y }}>
      <motion.div
        animate={reduce ? undefined : { y: [0, -floatY, 0] }}
        transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion() ?? false;
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 80, damping: 18 });
  const my = useSpring(rawY, { stiffness: 80, damping: 18 });

  function onMove(e: PointerEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <section
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative isolate flex min-h-dvh items-center overflow-hidden pb-20 pt-32"
    >
      <GradientBlobs />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />

      <div className="container grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3.5 py-1.5 text-xs font-medium">
              <span className="relative flex size-2">
              </span>
              Admissions open · Free demo sessions every week
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-heading text-5xl font-extrabold leading-[1.05] sm:text-6xl xl:text-7xl">
              Train. Intern. <span className="gradient-text">Get Placed.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-5 min-h-9 font-heading text-xl font-medium sm:text-2xl">
              Level up your{" "}
              <TypingWords words={["Skills", "Careers", "Confidence", "Offers"]} className="gradient-text" />
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Basic Syntax brings industry-grade training, real internships and hands-on placement guidance to
              your campus, so you graduate with skills, a portfolio and offers.
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton>
                <Link href="/courses" className={buttonVariants({ variant: "gradient", size: "lg" })}>
                  Explore Courses <ArrowRight />
                </Link>
              </MagneticButton>
              <Link href={ctaLink.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
                Book Free Demo Session
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Check className="size-4 text-brand-green" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Floating visual */}
        <Reveal direction="zoom" delay={0.3} className="relative mx-auto h-[440px] w-full max-w-md sm:h-[520px] lg:max-w-none">
          <Floating mx={mx} my={my} depth={14} reduce={reduce} floatY={6} duration={7} className="inset-x-2 top-[12%] sm:inset-x-8">
            <div className="glass rounded-2xl p-5 font-mono text-[12.5px] leading-7 sm:text-[13px]">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff7a7a]" />
                <span className="size-2.5 rounded-full bg-[#fde68a]" />
                <span className="size-2.5 rounded-full bg-brand-green" />
                <span className="ml-3 text-xs text-muted-foreground">career.ts</span>
              </div>
              <p className="text-muted-foreground">{"// your journey, compiled"}</p>
              <p>
                <span className="text-brand-cyan">const</span> you = <span className="text-brand-cyan">await</span>{" "}
                <span className="text-brand-blue">basicSyntax</span>.train();
              </p>
              <p>
                <span className="text-brand-cyan">const</span> offer = you.<span className="text-brand-blue">intern</span>().
                <span className="text-brand-blue">interview</span>();
              </p>
              <p>
                console.<span className="text-brand-blue">log</span>(offer.status);
              </p>
              <p className="text-brand-green">{'> "Placed ✓"'}</p>
            </div>
          </Floating>

          <Floating mx={mx} my={my} depth={34} reduce={reduce} floatY={12} duration={5.5} className="right-0 top-0">
            <div className="glass flex items-center gap-3 rounded-2xl p-3.5 pr-5">
              <span className="grid size-11 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                <Trophy className="size-5" />
              </span>
              <div>
                <p className="font-heading text-2xl font-bold leading-none">
                  <CountUp to={500} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Students placed</p>
              </div>
            </div>
          </Floating>

          <Floating mx={mx} my={my} depth={26} reduce={reduce} floatY={9} duration={6.5} delay={0.6} className="bottom-0 left-0">
            <div className="glass w-60 rounded-2xl p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Video className="size-4 text-brand-cyan" /> Mock Interview
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-green">
                  <span className="size-1.5 animate-pulse rounded-full bg-brand-green" /> Live
                </span>
              </div>
              <div className="space-y-2.5">
                {skills.map(([label, v], i) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
                      <span>{label}</span>
                      <span>{v}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "var(--gradient)" }}
                        initial={{ width: 0 }}
                        animate={{ width: `${v}%` }}
                        transition={{ duration: 1.2, delay: 1 + i * 0.15, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Floating>

          <Floating mx={mx} my={my} depth={40} reduce={reduce} floatY={14} duration={7.5} delay={1.2} className="bottom-8 right-2">
            <div className="glass rounded-2xl p-3.5 pr-5">
              <div className="flex -space-x-2">
                {mentors.map((m) => (
                  <span
                    key={m.initials}
                    className={cn(
                      "grid size-9 place-items-center rounded-full text-[11px] font-bold text-[#06080c] ring-2 ring-[#12141a]",
                      m.bg,
                    )}
                  >
                    {m.initials}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-sm font-semibold">Industry mentors</p>
              <p className="text-xs text-muted-foreground">Guiding every batch</p>
            </div>
          </Floating>
        </Reveal>
      </div>
    </section>
  );
}