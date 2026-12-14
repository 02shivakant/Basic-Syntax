import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal } from "@/components/motion/reveal";
import { Culture } from "@/components/sections/careers/culture";
import { HiringProcess } from "@/components/sections/careers/hiring-process";
import { JobBoard } from "@/components/sections/careers/job-board";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join ${site.name}. Open roles for trainers, placement coordinators, counsellors, content developers and more.`,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        breadcrumbs={[{ label: "Careers" }]}
        title={
          <>
            Build careers by <span className="gradient-text">building ours</span>
          </>
        }
        description="Join a team that helps students go from classroom to career. Do meaningful work, learn fast and grow with us."
      >
        <MagneticButton>
          <Link href="#openings" className={buttonVariants({ variant: "gradient", size: "lg" })}>
            View open roles
          </Link>
        </MagneticButton>
        <Link href="#open-application" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Send your resume
        </Link>
      </PageHero>

      <Culture />
      <JobBoard />

      <section id="open-application" className="container scroll-mt-24 py-16 sm:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <SectionHeading
            align="left"
            eyebrow="Open application"
            title={
              <>
                Don&apos;t see your role? <span className="gradient-text">Tell us about you.</span>
              </>
            }
            description="We're always meeting talented people. Send your resume and we'll keep you in mind for upcoming openings."
          />
          <Reveal direction="right">
            <LeadForm
              type="job"
              defaultValues={{ role: "Open application" }}
              title="Send your resume"
              description="PDF only, up to 2 MB."
            />
          </Reveal>
        </div>
      </section>

      <HiringProcess />
    </>
  );
}