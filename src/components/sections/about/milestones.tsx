"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

// Sample milestones: replace with your real timeline.
const items = [
  ["2021", "The first batch", "Started with a small batch and a big idea: practical, placement-focused training."],
  ["2022", "Our first campus", "Partnered with our first college and delivered a full semester program on campus."],
  ["2023", "Internships launched", "Introduced live-project internships with industry mentors."],
  ["2024", "Placement cell", "Built a dedicated placement cell and our first hiring partnerships."],
  ["2025", "10,000 learners", "Crossed ten thousand students trained across colleges and online batches."],
  ["2026", "Growing every day", "Expanding to more campuses, more tracks and more student success stories."],
];

export function Milestones() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Our journey"
        title={
          <>
            Milestones that shaped <span className="gradient-text">Basic Syntax</span>
          </>
        }
      />

      <ol ref={ref} className="relative mt-16 space-y-10 lg:space-y-14">
        <div aria-hidden className="absolute bottom-0 left-5 top-0 w-0.5 -translate-x-1/2 bg-white/10 lg:left-1/2" />
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-5 top-0 w-0.5 origin-top -translate-x-1/2 lg:left-1/2"
          style={{ scaleY: reduce ? 1 : scaleY, background: "linear-gradient(to bottom, #8ec5ff, #67e8f9, #86f7c3)" }}
        />

        {items.map(([year, title, text], i) => {
          const odd = i % 2 === 1;
          return (
            <li key={year} className="relative pl-14 lg:grid lg:grid-cols-2 lg:pl-0">
              <span
                aria-hidden
                className="absolute left-5 top-8 z-10 size-4 -translate-x-1/2 rounded-full ring-4 ring-background lg:left-1/2"
                style={{ background: "var(--gradient)" }}
              />
              <Reveal direction={odd ? "right" : "left"} className={cn("lg:pr-14", odd && "lg:col-start-2 lg:pl-14 lg:pr-0")}>
                <div className="glass rounded-2xl p-6">
                  <p className="font-heading text-3xl font-bold">
                    <span className="gradient-text">{year}</span>
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}