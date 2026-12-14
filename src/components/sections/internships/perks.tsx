import { Award, Briefcase, CalendarClock, FileText, Rocket, Users } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";

const perks = [
  { icon: Award, title: "Completion certificate", text: "A verified certificate that shows recruiters what you actually built." },
  { icon: FileText, title: "Letter of recommendation", text: "A personalised LOR from your mentor for longer internships." },
  { icon: Rocket, title: "Live projects", text: "Work on real briefs with code reviews, not toy assignments." },
  { icon: Users, title: "1:1 mentorship", text: "An industry mentor who tracks your progress every week." },
  { icon: Briefcase, title: "PPO consideration", text: "Top performers on longer tracks are considered for pre-placement offers." },
  { icon: CalendarClock, title: "Flexible schedule", text: "Weekly hours planned around your classes and exams." },
];

export function Perks() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="What you get"
        title={
          <>
            More than a line on your <span className="gradient-text">resume</span>
          </>
        }
        description="Every internship comes with the support and proof that make recruiters take notice."
      />
      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {perks.map(({ icon: Icon, title, text }) => (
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