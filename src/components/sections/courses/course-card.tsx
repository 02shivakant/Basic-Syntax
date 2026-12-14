import { ArrowUpRight, Binary, BrainCircuit, Clock, Cloud, Globe, Lightbulb, Star, Terminal, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import type { Course, CourseCategory } from "@/data/courses";
import { cn } from "@/lib/utils";

export const categoryIcons: Record<CourseCategory, LucideIcon> = {
  Programming: Terminal,
  "Web Development": Globe,
  DSA: Binary,
  "Data & AI": BrainCircuit,
  "DevOps & Cloud": Cloud,
  "Aptitude & Soft Skills": Lightbulb,
};

const badge = "inline-flex items-center gap-1 rounded-full border border-border bg-white/5 px-2.5 py-1 text-xs text-muted-foreground";

export function CourseCard({ course, className }: { course: Course; className?: string }) {
  const Icon = categoryIcons[course.category];

  return (
    <SpotlightCard className={cn("h-full transition-transform duration-300 hover:-translate-y-1.5", className)}>
      <Link href={`/courses/${course.slug}`} className="group flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
            <Icon className="size-5" />
          </span>
          <span className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 text-[11px] font-semibold text-brand-cyan">
            {course.category}
          </span>
        </div>

        <h3 className="mt-5 font-heading text-lg font-semibold leading-snug">{course.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{course.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className={badge}>{course.level}</span>
          <span className={badge}>
            <Clock className="size-3" /> {course.duration}
          </span>
          <span className={badge}>{course.mode}</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
          <span className="flex items-center gap-1.5 font-medium">
            <Star className="size-4 fill-brand-green text-brand-green" />
            {course.rating}
            <span className="font-normal text-muted-foreground">({course.learners.toLocaleString("en-IN")})</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand-cyan">
            View details
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </SpotlightCard>
  );
}