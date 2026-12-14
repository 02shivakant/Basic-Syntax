import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";

const steps = [
  ["Apply online", "Fill the short form with your preferred track and duration."],
  ["Screening call", "A 15-minute chat to understand your goals and current level."],
  ["Onboarding", "Meet your mentor, get your project brief and set up your workspace."],
  ["Live project sprints", "Build in weekly sprints with stand-ups and code reviews."],
  ["Review & certificate", "Present your work, get feedback, your certificate and next steps."],
];

export function HowItWorks() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            From application to <span className="gradient-text">certificate</span> in five steps
          </>
        }
      />
      <div className="relative mx-auto mt-14 max-w-3xl">
        <div
          aria-hidden
          className="absolute bottom-6 left-6 top-6 w-px -translate-x-1/2"
          style={{ background: "linear-gradient(to bottom, #8ec5ff, #67e8f9, #86f7c3)" }}
        />
        <RevealStagger className="space-y-6" stagger={0.12}>
          {steps.map(([title, text], i) => (
            <RevealItem key={title} direction="left">
              <div className="relative flex gap-5">
                <span
                  className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full font-heading font-bold text-[#06080c] shadow-[0_0_24px_-4px_rgba(103,232,249,0.6)]"
                  style={{ background: "var(--gradient)" }}
                >
                  {i + 1}
                </span>
                <div className="glass flex-1 rounded-2xl p-5">
                  <h3 className="font-heading text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}