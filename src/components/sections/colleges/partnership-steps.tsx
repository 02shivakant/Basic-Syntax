import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";

const steps = [
  ["Discovery call", "We understand your students, calendar, goals and current placement outcomes."],
  ["Custom proposal", "You get a tailored program plan, schedule and clear deliverables."],
  ["Launch on campus", "Our trainers start sessions, with assessments and mentoring from day one."],
  ["Review & scale", "Regular progress reports, feedback loops and plans to expand what works."],
];

export function PartnershipSteps() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="How partnership works"
        title={
          <>
            From first call to <span className="gradient-text">first batch</span> in four steps
          </>
        }
      />
      <RevealStagger className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
        <div
          aria-hidden
          className="absolute left-[12%] right-[12%] top-[3.25rem] hidden h-px lg:block"
          style={{ background: "linear-gradient(90deg, #8ec5ff, #67e8f9, #86f7c3)", opacity: 0.4 }}
        />
        {steps.map(([title, text], i) => (
          <RevealItem key={title} className="relative h-full">
            <div className="glass h-full rounded-2xl p-6">
              <span
                className="grid size-12 place-items-center rounded-full font-heading text-lg font-bold text-[#06080c] shadow-[0_0_24px_-4px_rgba(103,232,249,0.6)]"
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