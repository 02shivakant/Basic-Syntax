import { GraduationCap, HeartHandshake, Laptop, Rocket, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";

const perks: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Rocket, title: "Real ownership", text: "Own meaningful work from week one, not busywork." },
  { icon: GraduationCap, title: "Always learning", text: "Learning budget, internal sessions and mentors who teach." },
  { icon: TrendingUp, title: "Fast growth", text: "A growing company means growing roles and responsibilities." },
  { icon: Laptop, title: "Flexible work", text: "Hybrid and remote options for many roles." },
  { icon: Users, title: "Great people", text: "A friendly, high-energy team that celebrates wins together." },
  { icon: HeartHandshake, title: "Visible impact", text: "See students you trained walk into their first job." },
];

const values = ["Students first", "Honest feedback", "Ship and learn", "Own the outcome", "Be kind, be direct"];

export function Culture() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Life at Basic Syntax"
        title={
          <>
            Do work that <span className="gradient-text">changes careers</span>
          </>
        }
        description="We're a small, ambitious team helping thousands of students get hired. Come build it with us."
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

      <Reveal className="mt-12">
        <ul className="flex flex-wrap justify-center gap-3" aria-label="Our values">
          {values.map((v) => (
            <li key={v} className="rounded-full border border-border bg-white/5 px-5 py-2.5 font-heading text-sm font-semibold">
              <span className="gradient-text">{v}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}