"use client";

import { motion, useReducedMotion } from "motion/react";
import { Building2, Check, GraduationCap, Presentation, Users, Zap, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type Program = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  text: string;
  points: string[];
  facts: [string, string][];
};

// Sample details: adjust to match what you actually offer.
const programs: Program[] = [
  {
    id: "semester",
    label: "Semester Training",
    icon: GraduationCap,
    title: "A full semester of job-ready training",
    text: "Timetable-integrated sessions that build skills steadily across the semester.",
    points: ["Structured curriculum mapped to hiring needs", "Weekly assignments and assessments", "Mid-term and final skill evaluation", "Progress reports for the department"],
    facts: [["Duration", "12–16 weeks"], ["Format", "On campus"], ["Best for", "2nd–4th year"]],
  },
  {
    id: "bootcamp",
    label: "Bootcamp",
    icon: Zap,
    title: "Intensive skill sprints",
    text: "Short, high-energy bootcamps that take students from basics to a working project.",
    points: ["Full-day hands-on sessions", "One capstone project per batch", "Mentors on the floor throughout", "Certificate for every participant"],
    facts: [["Duration", "2–4 weeks"], ["Format", "On campus"], ["Best for", "Final-year batches"]],
  },
  {
    id: "faculty",
    label: "Faculty Development",
    icon: Users,
    title: "Upskill your faculty",
    text: "Practical programs that bring current industry tools and teaching methods into your classrooms.",
    points: ["Hands-on sessions on modern tech stacks", "Teaching and assessment techniques", "Ready-to-use lab material", "Certificates for participants"],
    facts: [["Duration", "3–5 days"], ["Format", "On campus"], ["Best for", "Faculty & staff"]],
  },
  {
    id: "workshop",
    label: "Workshops",
    icon: Presentation,
    title: "Focused one-day workshops",
    text: "Quick, practical sessions on a single topic, from resume building to a first web app.",
    points: ["Resume and LinkedIn clinics", "Intro to web, data and DevOps", "Coding contests and hackathons", "Career guidance talks"],
    facts: [["Duration", "1–2 days"], ["Format", "On campus"], ["Best for", "All years"]],
  },
  {
    id: "drive",
    label: "Placement Drives",
    icon: Building2,
    title: "End-to-end drive support",
    text: "We prepare your students and help bring hiring companies to your campus.",
    points: ["Pre-drive aptitude and interview training", "Company outreach and scheduling", "On-day coordination support", "Post-drive feedback for students"],
    facts: [["Duration", "As scheduled"], ["Format", "On campus / virtual"], ["Best for", "Placement cells"]],
  },
];

export function ProgramsTabs() {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(programs[0].id);

  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Campus programs"
        title={
          <>
            Programs that fit <span className="gradient-text">your campus</span>
          </>
        }
        description="Pick one program or combine several. We tailor everything to your calendar and student needs."
      />

      <Reveal className="mt-12">
        <Tabs value={value} onValueChange={setValue} className="block">
          <TabsList className="h-auto w-full flex-nowrap justify-start gap-2 overflow-x-auto rounded-none bg-transparent p-0 sm:flex-wrap sm:justify-center">
            {programs.map((p) => {
              const Icon = p.icon;
              return (
                <TabsTrigger
                  key={p.id}
                  value={p.id}
                  className={cn(
                    "relative isolate h-auto flex-none gap-2 rounded-full border border-border bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground",
                    "data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-[#06080c] data-[state=active]:shadow-none",
                    "dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-transparent dark:data-[state=active]:text-[#06080c]",
                  )}
                >
                  {value === p.id && (
                    <motion.span
                      layoutId="program-pill"
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: "var(--gradient)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon className="size-4" />
                  {p.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {programs.map((p) => {
            const Icon = p.icon;
            return (
              <TabsContent key={p.id} value={p.id} className="mt-8 w-full">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="glass grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]"
                >
                  <div>
                    <h3 className="font-heading text-2xl font-bold sm:text-3xl">{p.title}</h3>
                    <p className="mt-3 text-muted-foreground">{p.text}</p>
                    <ul className="mt-6 space-y-3">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm sm:text-base">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[#06080c]" style={{ background: "var(--gradient)" }}>
                            <Check className="size-3" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <Link href="#invite" className={buttonVariants({ variant: "gradient", className: "mt-8" })}>
                      Invite us for this program
                    </Link>
                  </div>

                  <div className="rounded-2xl border border-border bg-white/[0.03] p-6">
                    <span className="grid size-14 place-items-center rounded-2xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                      <Icon className="size-7" />
                    </span>
                    <dl className="mt-6 divide-y divide-border">
                      {p.facts.map(([label, v]) => (
                        <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                          <dt className="text-sm text-muted-foreground">{label}</dt>
                          <dd className="text-right font-heading text-base font-semibold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </motion.div>
              </TabsContent>
            );
          })}
        </Tabs>
      </Reveal>
    </section>
  );
}