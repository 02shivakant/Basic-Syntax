
"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Minus } from "lucide-react";
import { useState } from "react";
import { LeadForm } from "@/components/forms/lead-form";
import { SectionHeading } from "@/components/layout/section-heading";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { durationMeta, internshipTracks, weeklyHours, type Duration, type TrackName } from "@/data/internships";
import { cn } from "@/lib/utils";
import { durationOptions } from "@/lib/validations";

type ChipGroupProps<T extends string> = {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  layoutId: string;
};

function ChipGroup<T extends string>({ label, options, value, onChange, layoutId }: ChipGroupProps<T>) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold">{label}</p>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o === value;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o)}
              className={cn(
                "relative isolate rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                on
                  ? "border-transparent text-[#06080c]"
                  : "border-border bg-white/[0.03] text-muted-foreground hover:border-brand-cyan/40 hover:text-foreground",
              )}
            >
              {on && (
                <motion.span
                  layoutId={layoutId}
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: "var(--gradient)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PlanAndApply() {
  const reduce = useReducedMotion();
  const [track, setTrack] = useState<TrackName>(internshipTracks[0].name);
  const [duration, setDuration] = useState<Duration>("2 months");
  const [applied, setApplied] = useState<{ track: TrackName; duration: Duration } | null>(null);

  const meta = durationMeta[duration];
  const info = internshipTracks.find((t) => t.name === track) ?? internshipTracks[0];
  const benefits: [string, boolean][] = [
    ["Completion certificate", true],
    ["Resume review + mock interview", true],
    ["Mentor-led live project work", true],
    ["Letter of recommendation", meta.letter],
    ["Capstone project with demo day", meta.capstone],
    ["PPO consideration for top performers", meta.ppo],
  ];

  return (
    <>
      <section id="plan" className="container scroll-mt-24 py-16 sm:py-24">
        <SectionHeading
          eyebrow="Plan builder"
          title={
            <>
              Design your <span className="gradient-text">internship</span>
            </>
          }
          description="Choose a track and duration to see exactly what you'd get."
        />

        <Reveal className="mt-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
            <div className="glass space-y-8 rounded-3xl p-6 sm:p-8">
              <ChipGroup
                label="1. Choose your track"
                options={internshipTracks.map((t) => t.name)}
                value={track}
                onChange={setTrack}
                layoutId="plan-track"
              />
              <ChipGroup label="2. Choose your duration" options={durationOptions} value={duration} onChange={setDuration} layoutId="plan-duration" />
            </div>

            <div className="glass rounded-3xl p-6 sm:p-8" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${track}|${duration}`}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Your plan</p>
                  <h3 className="mt-2 font-heading text-2xl font-bold">
                    <span className="gradient-text">{duration}</span> · {track}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{info.summary}</p>

                  <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-2xl border border-border bg-white/[0.04] p-3">
                      <dd className="font-heading text-2xl font-bold">
                        <CountUp to={meta.weeks} duration={0.6} />
                      </dd>
                      <dt className="text-xs text-muted-foreground">Weeks</dt>
                    </div>
                    <div className="rounded-2xl border border-border bg-white/[0.04] p-3">
                      <dd className="font-heading text-2xl font-bold">
                        <CountUp to={meta.projects} duration={0.6} />
                      </dd>
                      <dt className="text-xs text-muted-foreground">{meta.projects === 1 ? "Project" : "Projects"}</dt>
                    </div>
                    <div className="rounded-2xl border border-border bg-white/[0.04] p-3">
                      <dd className="font-heading text-2xl font-bold">{weeklyHours}</dd>
                      <dt className="text-xs text-muted-foreground">Hrs / week</dt>
                    </div>
                  </dl>

                  <ul className="mt-6 space-y-2.5">
                    {benefits.map(([label, on]) => (
                      <li key={label} className={cn("flex items-center gap-3 text-sm", !on && "opacity-45")}>
                        <span
                          className={cn("grid size-5 shrink-0 place-items-center rounded-full", on ? "text-[#06080c]" : "bg-white/10")}
                          style={on ? { background: "var(--gradient)" } : undefined}
                        >
                          {on ? <Check className="size-3" /> : <Minus className="size-3" />}
                        </span>
                        {label}
                        {!on && <span className="sr-only"> (not included in this duration)</span>}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#apply"
                    onClick={() => setApplied({ track, duration })}
                    className={cn(buttonVariants({ variant: "gradient", size: "lg" }), "mt-7 w-full")}
                  >
                    Apply with this plan
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="apply" className="container scroll-mt-24 pb-16 sm:pb-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Apply now"
              title={
                <>
                  Your first <span className="gradient-text">real project</span> starts here
                </>
              }
              description="Share a few details and our team will reach out for a short screening call."
            />
            <AnimatePresence>
              {applied && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-green/40 bg-brand-green/10 px-4 py-2 text-sm font-medium text-brand-green"
                >
                  <Check className="size-4" /> Plan selected: {applied.duration} · {applied.track}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <Reveal direction="right">
            <LeadForm
              key={applied ? `${applied.track}|${applied.duration}` : "blank"}
              type="internship"
              defaultValues={applied ? { track: applied.track, duration: applied.duration } : undefined}
              title="Apply for your internship"
              description="Takes about two minutes. We reply within 2 working days."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}