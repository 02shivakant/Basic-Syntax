import { Check, GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { Benefits } from "@/components/sections/colleges/benefits";
import { PartnershipSteps } from "@/components/sections/colleges/partnership-steps";
import { ProgramsTabs } from "@/components/sections/colleges/programs-tabs";
import { buttonVariants } from "@/components/ui/button";
import { partnerColleges } from "@/data/partners";

export const metadata: Metadata = {
  title: "For Colleges",
  description:
    "Bring Basic Syntax to your campus: semester training, bootcamps, faculty development, workshops and placement drives.",
  alternates: { canonical: "/colleges" },
};

const inviteNotes = [
  "A tailored proposal within 2 working days",
  "Flexible scheduling around your academic calendar",
  "No obligation. Start with a discovery call",
];

export default function CollegesPage() {
  return (
    <>
      <PageHero
        eyebrow="For colleges"
        breadcrumbs={[{ label: "For Colleges" }]}
        title={
          <>
            Bring job-ready training <span className="gradient-text">to your campus</span>
          </>
        }
        description="We partner with colleges to train students, upskill faculty and lift placement outcomes, with zero logistics burden on your team."
      >
        <MagneticButton>
          <Link href="#invite" className={buttonVariants({ variant: "gradient", size: "lg" })}>
            Invite us to your campus
          </Link>
        </MagneticButton>
        <Link href="#programs" className={buttonVariants({ variant: "outline", size: "lg" })}>
          See programs
        </Link>
      </PageHero>

      <div id="programs" className="scroll-mt-24">
        <ProgramsTabs />
      </div>
      <PartnershipSteps />
      <Benefits />

      <section aria-label="Partner colleges" className="py-12">
        <p className="mb-8 px-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Colleges we&apos;ve worked with
        </p>
        {/* Sample names: replace in src/data/partners.ts */}
        <Marquee speed={38}>
          {partnerColleges.map((n) => (
            <span key={n} className="flex items-center gap-2.5 whitespace-nowrap font-heading text-base font-semibold text-muted-foreground/80 sm:text-lg">
              <GraduationCap className="size-5 text-brand-cyan/70" /> {n}
            </span>
          ))}
        </Marquee>
      </section>

      <section id="invite" className="container scroll-mt-24 py-16 sm:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Partner with us"
              title={
                <>
                  Invite us to your <span className="gradient-text">campus</span>
                </>
              }
              description="Tell us about your college and what you'd like to achieve. Our campus team will take it from there."
            />
            <Reveal delay={0.2}>
              <ul className="mt-8 space-y-3">
                {inviteNotes.map((n) => (
                  <li key={n} className="flex items-center gap-3 text-sm sm:text-base">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full text-[#06080c]" style={{ background: "var(--gradient)" }}>
                      <Check className="size-3.5" />
                    </span>
                    {n}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal direction="right">
            <LeadForm type="college" title="Campus partnership enquiry" description="Takes two minutes. We reply within 2 working days." />
          </Reveal>
        </div>
      </section>
    </>
  );
}