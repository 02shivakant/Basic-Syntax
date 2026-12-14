"use client";

import { motion, useReducedMotion } from "motion/react";
import { Calculator, Check, FileText, MessagesSquare, Terminal, Users, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type Tool = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  text: string;
  points: string[];
  stats: [string, string][];
};

// Sample figures: adjust to match what you actually offer.
const tools: Tool[] = [
  {
    id: "resume",
    label: "Resume",
    icon: FileText,
    title: "A resume that gets shortlisted",
    text: "ATS-friendly resumes and profiles that tell your story in six seconds.",
    points: ["One-on-one resume reviews", "ATS-friendly templates", "LinkedIn and GitHub makeover", "Project description coaching"],
    stats: [["Review rounds", "3"], ["Turnaround", "48 hrs"], ["Templates", "ATS-ready"]],
  },
  {
    id: "aptitude",
    label: "Aptitude",
    icon: Calculator,
    title: "Clear the first round, every time",
    text: "Speed, accuracy and smart shortcuts for the online tests that filter most candidates.",
    points: ["Quant, reasoning and verbal drills", "Shortcuts for speed and accuracy", "Sectional and full-length mocks", "Company-pattern practice"],
    stats: [["Mock tests", "20+"], ["Question bank", "2,000+"], ["Analytics", "Per test"]],
  },
  {
    id: "gd",
    label: "Group Discussion",
    icon: Users,
    title: "Speak up. Stand out.",
    text: "Learn to enter, add value and close a discussion without dominating or disappearing.",
    points: ["GD structure and entry strategies", "Active listening and rebuttals", "Live mock GDs with feedback", "Current-affairs briefings"],
    stats: [["Mock GDs", "10+"], ["Batch size", "≤ 12"], ["Feedback", "Same day"]],
  },
  {
    id: "technical",
    label: "Technical Rounds",
    icon: Terminal,
    title: "Think out loud, solve with confidence",
    text: "Practise the way real technical interviews run: live coding, follow-ups and deep dives.",
    points: ["DSA and core CS revision (OS, DBMS, CN)", "Live coding on a shared editor", "Project deep-dive practice", "Company-wise question sets"],
    stats: [["Mock rounds", "8+"], ["Interviewers", "Industry"], ["Reports", "Written"]],
  },
  {
    id: "hr",
    label: "HR Interview",
    icon: MessagesSquare,
    title: "Ace the conversation, not just the questions",
    text: "Answer behavioural questions clearly, and know how to negotiate the offer you earn.",
    points: ["A tell-me-about-yourself that lands", "Behavioural answers with the STAR method", "Salary and offer negotiation", "Body language and etiquette"],
    stats: [["Mock HR rounds", "5+"], ["Video review", "Included"], ["Question bank", "150+"]],
  },
];

export function ToolkitTabs() {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(tools[0].id);

  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Placement toolkit"
        title={
          <>
            Everything between you and <span className="gradient-text">the offer letter</span>
          </>
        }
        description="Five focused modules that cover every stage of a campus or off-campus hiring process."
      />

      <Reveal className="mt-12">
        <Tabs value={value} onValueChange={setValue} className="block">
          <TabsList className="h-auto w-full flex-nowrap justify-start gap-2 overflow-x-auto rounded-none bg-transparent p-0 sm:flex-wrap sm:justify-center">
            {tools.map((t) => {
              const Icon = t.icon;
              return (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  className={cn(
                    "relative isolate h-auto flex-none gap-2 rounded-full border border-border bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-muted-foreground shadow-none transition-colors hover:text-foreground",
                    "data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-[#06080c] data-[state=active]:shadow-none",
                    "dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-transparent dark:data-[state=active]:text-[#06080c]",
                  )}
                >
                  {value === t.id && (
                    <motion.span
                      layoutId="toolkit-pill"
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: "var(--gradient)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon className="size-4" />
                  {t.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <TabsContent key={t.id} value={t.id} className="mt-8 w-full">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="glass grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]"
                >
                  <div>
                    <h3 className="font-heading text-2xl font-bold sm:text-3xl">{t.title}</h3>
                    <p className="mt-3 text-muted-foreground">{t.text}</p>
                    <ul className="mt-6 space-y-3">
                      {t.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-sm sm:text-base">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[#06080c]" style={{ background: "var(--gradient)" }}>
                            <Check className="size-3" />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-border bg-white/[0.03] p-6">
                    <span className="grid size-14 place-items-center rounded-2xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                      <Icon className="size-7" />
                    </span>
                    <dl className="mt-6 divide-y divide-border">
                      {t.stats.map(([label, v]) => (
                        <div key={label} className="flex items-baseline justify-between py-3">
                          <dt className="text-sm text-muted-foreground">{label}</dt>
                          <dd className="font-heading text-lg font-semibold">{v}</dd>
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