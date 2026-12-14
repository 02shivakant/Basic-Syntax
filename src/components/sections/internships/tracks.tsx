"use client";

import { ArrowRight, Binary, BrainCircuit, ChevronDown, Cloud, Globe, Megaphone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { internshipTracks, type TrackName } from "@/data/internships";
import { cn } from "@/lib/utils";

const icons: Record<TrackName, LucideIcon> = {
  "Web Development": Globe,
  "Software Engineering / DSA": Binary,
  "Data & AI": BrainCircuit,
  "DevOps & Cloud": Cloud,
  "Digital Marketing": Megaphone,
};

export function Tracks() {
  const [active, setActive] = useState(0);

  return (
    <section id="tracks" className="container scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Internship tracks"
        title={
          <>
            Pick a track. <span className="gradient-text">Ship real work.</span>
          </>
        }
        description="Five tracks, each built around live projects and mentor feedback. Hover or tap a card to explore."
      />

      <RevealStagger className="mt-14 flex flex-col gap-4 lg:min-h-[30rem] lg:flex-row" stagger={0.08}>
        {internshipTracks.map((t, i) => {
          const Icon = icons[t.name];
          const open = i === active;
          return (
            <RevealItem
              key={t.name}
              className={cn("min-w-0 transition-[flex-grow] duration-500 ease-out", open ? "lg:flex-[3]" : "lg:flex-[1]")}
            >
              <SpotlightCard className={cn("h-full w-full transition-colors duration-500", open && "border-brand-cyan/40")}>
                <div onMouseEnter={() => setActive(i)} className="h-full p-5 sm:p-6">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setActive(i)}
                      className="flex w-full items-center gap-3 text-left lg:flex-col lg:items-start lg:gap-4"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                        <Icon className="size-6" />
                      </span>
                      <span className="font-heading text-lg font-semibold leading-snug">{t.name}</span>
                      <ChevronDown className={cn("ml-auto size-5 shrink-0 transition-transform lg:hidden", open && "rotate-180")} />
                    </button>
                  </h3>

                  <div
                    aria-hidden={!open}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-5 pt-5 lg:min-w-[17rem]">
                        <p className="text-sm leading-relaxed text-muted-foreground">{t.summary}</p>
                        <ul className="flex flex-wrap gap-2">
                          <li className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 text-xs font-semibold text-brand-cyan">
                            {t.mode}
                          </li>
                          {t.skills.map((s) => (
                            <li key={s} className="rounded-full border border-border bg-white/5 px-3 py-1 text-xs">
                              {s}
                            </li>
                          ))}
                        </ul>
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">You&apos;ll build</p>
                          <ul className="space-y-1.5 text-sm">
                            {t.projects.map((p) => (
                              <li key={p} className="flex items-center gap-2">
                                <span className="size-1.5 shrink-0 rounded-full bg-brand-green" />
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          href="#plan"
                          tabIndex={open ? 0 : -1}
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan"
                        >
                          Build my plan <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </section>
  );
}