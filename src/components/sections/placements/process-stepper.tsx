"use client";

import { motion, useReducedMotion } from "motion/react";
import { Building2, ClipboardCheck, GraduationCap, Trophy, Video, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardCheck, title: "Assessment", text: "A skills and aptitude check shows exactly where you stand today." },
  { icon: GraduationCap, title: "Training", text: "Targeted modules fill your gaps in coding, aptitude and communication." },
  { icon: Video, title: "Mock Interviews", text: "Practise with industry mentors and get detailed, honest feedback." },
  { icon: Building2, title: "Placement Drives", text: "Get referred and shortlisted for roles at our hiring partners." },
  { icon: Trophy, title: "Offer", text: "Negotiate, choose well and start your career with confidence." },
];

const view = { once: true, margin: "-60px" } as const;

export function ProcessStepper() {
  const reduce = useReducedMotion();

  return (
    <section id="process" className="container scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Our process"
        title={
          <>
            Five stages from <span className="gradient-text">where you are</span> to the offer letter
          </>
        }
        description="A proven path that turns preparation into placements."
      />

      <ol className="mt-14 grid gap-5 lg:grid-cols-5">
        {steps.map(({ icon: Icon, title, text }, i) => {
          const base = i * 0.25;
          return (
            <li key={title}>
              <motion.div
                className="h-full"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={view}
                transition={{ delay: base, duration: 0.6 }}
              >
                <div className="mb-4 h-0.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full origin-left"
                    style={{ background: "var(--gradient)" }}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={view}
                    transition={{ delay: base + 0.2, duration: 0.7, ease: "easeOut" }}
                  />
                </div>
                <div className="glass h-full rounded-2xl p-5">
                  <div className="relative grid size-12 place-items-center rounded-xl border border-border bg-white/5 text-muted-foreground">
                    <Icon className="size-5" />
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 grid place-items-center rounded-xl text-[#06080c]"
                      style={{ background: "var(--gradient)" }}
                      initial={reduce ? false : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={view}
                      transition={{ delay: base + 0.4, duration: 0.5 }}
                    >
                      <Icon className="size-5" />
                    </motion.span>
                  </div>
                  <p className="mt-4 font-mono text-xs text-muted-foreground">Stage 0{i + 1}</p>
                  <h3 className="mt-1 font-heading text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}