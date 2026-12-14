import { ArrowRight, Code2, Database, Trophy, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";

type Path = {
  icon: LucideIcon;
  title: string;
  goal: string;
  duration: string;
  steps: { label: string; slug: string }[];
};

const paths: Path[] = [
  {
    icon: Trophy,
    title: "Placement-Ready",
    goal: "Clear aptitude, coding and interview rounds at top recruiters.",
    duration: "≈ 6 months",
    steps: [
      { label: "Aptitude & Logical Reasoning", slug: "aptitude-logical-reasoning" },
      { label: "C & C++ Essentials", slug: "c-cpp-programming-essentials" },
      { label: "DSA Mastery", slug: "dsa-mastery" },
      { label: "Communication & Interview Mastery", slug: "communication-interview-mastery" },
    ],
  },
  {
    icon: Code2,
    title: "Web Developer",
    goal: "Go from zero to shipping complete, deployed web applications.",
    duration: "≈ 8 months",
    steps: [
      { label: "Frontend with React", slug: "frontend-development-react" },
      { label: "Backend with Node.js", slug: "backend-development-nodejs" },
      { label: "Full Stack Web Development", slug: "full-stack-web-development" },
    ],
  },
  {
    icon: Database,
    title: "Data Starter",
    goal: "Learn to analyse data and build your first machine learning models.",
    duration: "≈ 8 months",
    steps: [
      { label: "Python Foundations", slug: "python-programming-foundations" },
      { label: "Data Analytics with Python & SQL", slug: "data-analytics-python-sql" },
      { label: "Machine Learning & AI Essentials", slug: "machine-learning-essentials" },
    ],
  },
];

export function Roadmaps() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Choose your path"
        title={
          <>
            Not sure what to take? <span className="gradient-text">Follow a roadmap.</span>
          </>
        }
        description="Goal-based learning paths that tell you exactly what to learn, and in which order."
      />

      <RevealStagger className="mt-14 grid gap-5 lg:grid-cols-3" stagger={0.12}>
        {paths.map(({ icon: Icon, title, goal, duration, steps }) => (
          <RevealItem key={title} className="h-full">
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-12 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                    <Icon className="size-6" />
                  </span>
                  <span className="rounded-full border border-border bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                    {duration}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{goal}</p>

                <ol className="mt-6 space-y-3">
                  {steps.map((s, i) => (
                    <li key={s.slug}>
                      <Link
                        href={`/courses/${s.slug}`}
                        className="group flex items-center gap-3 rounded-xl border border-border bg-white/[0.04] px-3.5 py-3 text-sm transition-colors hover:border-brand-cyan/50 hover:bg-white/[0.07]"
                      >
                        <span
                          className="grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold text-[#06080c]"
                          style={{ background: "var(--gradient)" }}
                        >
                          {i + 1}
                        </span>
                        <span className="flex-1 font-medium">{s.label}</span>
                        <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand-cyan" />
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}