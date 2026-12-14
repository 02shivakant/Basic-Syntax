import { Eye, Target } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { CountUp } from "@/components/motion/count-up";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";

// Sample numbers: replace with your real figures.
const stats = [
  { to: 12000, suffix: "+", label: "Students trained" },
  { to: 50, suffix: "+", label: "Partner colleges" },
  { to: 100, suffix: "+", label: "Hiring partners" },
  { to: 92, suffix: "%", label: "Placement rate" },
];

const cards = [
  {
    icon: Target,
    title: "Our mission",
    text: "Make every student skilled, confident and hireable, no matter which college they come from.",
  },
  {
    icon: Eye,
    title: "Our vision",
    text: "A country where talent is judged by skill and effort, not by campus name or connections.",
  },
];

export function Story() {
  return (
    <section className="container py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our story"
            title={
              <>
                Why do so many talented students <span className="gradient-text">still miss out?</span>
              </>
            }
          />
          <Reveal delay={0.2} className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Basic Syntax started with a simple observation: students graduate with degrees but without the
              skills, practice or guidance that hiring rounds actually test.
            </p>
            <p>
              So we built what was missing: industry-led training on campus, internships on live projects, and
              hands-on placement guidance from resume to offer letter. [Add your founding story, year and founders
              here.]
            </p>
          </Reveal>
        </div>

        <RevealStagger className="grid gap-5" stagger={0.12}>
          {cards.map(({ icon: Icon, title, text }) => (
            <RevealItem key={title}>
              <div className="glass flex gap-5 rounded-2xl p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>

      <Reveal className="mt-16" direction="zoom">
        <dl className="glass grid grid-cols-2 gap-y-8 rounded-3xl px-4 py-10 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {stats.map(({ label, ...n }) => (
            <div key={label} className="px-4 text-center">
              <dd className="font-heading text-4xl font-bold sm:text-5xl">
                <CountUp {...n} className="gradient-text" />
              </dd>
              <dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}