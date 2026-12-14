import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/layout/cta-banner";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CountUp } from "@/components/motion/count-up";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";
import { ProcessStepper } from "@/components/sections/placements/process-stepper";
import { ReadinessChecklist } from "@/components/sections/placements/readiness-checklist";
import { RecentTicker } from "@/components/sections/placements/recent-ticker";
import { SuccessStories } from "@/components/sections/placements/success-stories";
import { ToolkitTabs } from "@/components/sections/placements/toolkit-tabs";
import { buttonVariants } from "@/components/ui/button";
import { hiringCompanies } from "@/data/partners";

export const metadata: Metadata = {
  title: "Placements",
  description:
    "Resume building, aptitude, group discussion, technical and HR interview preparation, plus referrals to our hiring partners.",
  alternates: { canonical: "/placements" },
};

// Sample numbers: replace with your real figures.
const stats = [
  { to: 500, suffix: "+", label: "Students placed" },
  { to: 92, suffix: "%", label: "Placement rate" },
  { to: 12, prefix: "₹", suffix: " LPA", label: "Highest package" },
  { to: 4.5, decimals: 1, prefix: "₹", suffix: " LPA", label: "Average package" },
];

export default function PlacementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Placements"
        breadcrumbs={[{ label: "Placements" }]}
        title={
          <>
            From preparation to <span className="gradient-text">placement</span>
          </>
        }
        description="Resume reviews, mock interviews and referrals, with mentors beside you until the offer letter lands."
      >
        <MagneticButton>
          <Link
            href="/contact?course=Placement%20Guidance"
            className={buttonVariants({ variant: "gradient", size: "lg" })}
          >
            Get placement guidance
          </Link>
        </MagneticButton>
        <Link href="#process" className={buttonVariants({ variant: "outline", size: "lg" })}>
          See our process
        </Link>
      </PageHero>

      <section aria-label="Placement results" className="container pb-8">
        <Reveal direction="zoom">
          <dl className="glass grid grid-cols-2 gap-y-8 rounded-3xl px-4 py-10 lg:grid-cols-4 lg:divide-x lg:divide-border">
            {stats.map(({ label, ...n }) => (
              <div key={label} className="flex flex-col items-center px-4 text-center">
                <dd className="font-heading text-4xl font-bold sm:text-5xl">
                  <CountUp {...n} className="gradient-text" />
                </dd>
                <dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <ProcessStepper />
      <ToolkitTabs />

      <section className="container py-16 sm:py-24">
        <SectionHeading
          eyebrow="Hiring partners"
          title={
            <>
              Where our students <span className="gradient-text">get hired</span>
            </>
          }
          description="Companies that trust Basic Syntax learners with real roles."
        />
        {/* Sample names for layout: replace in src/data/partners.ts */}
        <RevealStagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" stagger={0.05}>
          {hiringCompanies.map((name) => (
            <RevealItem key={name}>
              <div className="glow-border glass group flex items-center gap-3 rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 font-heading text-lg font-bold text-brand-cyan transition-colors group-hover:bg-[image:var(--gradient)] group-hover:text-[#06080c]">
                  {name[0]}
                </span>
                <span className="font-heading font-semibold">{name}</span>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      <SuccessStories />

      <section className="container py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Fresh offers"
              title={
                <>
                  New offers, <span className="gradient-text">every week</span>
                </>
              }
              description="Our placement cell works year-round, with referrals, drives and interview slots opening constantly."
            />
            <Reveal delay={0.2}>
              <Link href="/contact?course=Placement%20Guidance" className={buttonVariants({ variant: "outline", size: "lg", className: "mt-8" })}>
                Be our next success story
              </Link>
            </Reveal>
          </div>
          <Reveal direction="right">
            <RecentTicker />
          </Reveal>
        </div>
      </section>

      <ReadinessChecklist />
      <CtaBanner />
    </>
  );
}