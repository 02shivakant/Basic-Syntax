import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";

const steps = [
  ["Apply", "Send your application and resume. We read every one."],
  ["Intro call", "A short, friendly chat about you, the role and what you want next."],
  ["Skills round", "A demo session, task or technical discussion relevant to the role."],
  ["Final chat & offer", "Meet the team, ask us anything and get a decision within days."],
];

export function HiringProcess() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="Hiring process"
        title={
          <>
            Simple, fast and <span className="gradient-text">transparent</span>
          </>
        }
        description="No endless rounds. You'll always know where you stand."
      />
      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
        {steps.map(([title, text], i) => (
          <RevealItem key={title} className="h-full">
            <div className="glass h-full rounded-2xl p-6">
              <span
                className="grid size-11 place-items-center rounded-full font-heading font-bold text-[#06080c]"
                style={{ background: "var(--gradient)" }}
              >
                {i + 1}
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}