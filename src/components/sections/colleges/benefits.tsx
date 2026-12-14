import { BarChart3, Briefcase, CalendarCheck, GraduationCap, Layers, Sparkles, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";

const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Briefcase, title: "Stronger placement outcomes", text: "Training mapped to what recruiters test, plus access to our hiring network." },
  { icon: Layers, title: "Industry-aligned curriculum", text: "Modern tools and skills that complement your academic syllabus." },
  { icon: CalendarCheck, title: "Zero logistics burden", text: "We handle trainers, material, schedules and assessments end to end." },
  { icon: GraduationCap, title: "Faculty upskilling", text: "Your teachers learn alongside industry trainers and keep the skills." },
  { icon: BarChart3, title: "Measurable progress", text: "Regular reports on attendance, assessments and student improvement." },
  { icon: Sparkles, title: "Engaged students", text: "Projects, contests and mentoring that students actually enjoy." },
];

export function Benefits() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Why colleges choose us"
        title={
          <>
            Better outcomes for <span className="gradient-text">students and your institution</span>
          </>
        }
      />
      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {benefits.map(({ icon: Icon, title, text }) => (
          <RevealItem key={title} className="h-full">
            <SpotlightCard className="h-full">
              <div className="p-6">
                <span className="grid size-12 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}