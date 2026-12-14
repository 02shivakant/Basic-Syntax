import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/layout/cta-banner";
import { PageHero } from "@/components/layout/page-hero";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { HowItWorks } from "@/components/sections/internships/how-it-works";
import { InternshipFaq } from "@/components/sections/internships/internship-faq";
import { Perks } from "@/components/sections/internships/perks";
import { PlanAndApply } from "@/components/sections/internships/plan-builder";
import { Tracks } from "@/components/sections/internships/tracks";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Internships",
  description:
    "Live-project internships in web development, DSA, data & AI, DevOps and digital marketing, with mentors, certificates and placement support.",
  alternates: { canonical: "/internships" },
};

export default function InternshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Internships"
        breadcrumbs={[{ label: "Internships" }]}
        title={
          <>
            Real projects. Real mentors. <span className="gradient-text">Real experience.</span>
          </>
        }
        description="Skip the 'no experience' trap. Build live projects with industry mentors and graduate with proof of work."
      >
        <MagneticButton>
          <Link href="#apply" className={buttonVariants({ variant: "gradient", size: "lg" })}>
            Apply now
          </Link>
        </MagneticButton>
        <Link href="#tracks" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Explore tracks
        </Link>
      </PageHero>

      <Tracks />
      <Perks />
      <HowItWorks />
      <PlanAndApply />
      <InternshipFaq />
      <CtaBanner />
    </>
  );
}