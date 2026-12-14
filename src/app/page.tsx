import type { Metadata } from "next";
import { CtaBanner } from "@/components/layout/cta-banner";
import { CounsellingStrip } from "@/components/sections/home/counselling-strip";
import { Hero } from "@/components/sections/home/hero";
import { JourneyTimeline } from "@/components/sections/home/journey-timeline";
import { PopularCourses } from "@/components/sections/home/popular-courses";
import { Services } from "@/components/sections/home/services";
import { StatsBand } from "@/components/sections/home/stats-band";
import { Testimonials } from "@/components/sections/home/testimonials";
import { TrustMarquee } from "@/components/sections/home/trust-marquee";
import { WhyChooseUs } from "@/components/sections/home/why-choose-us";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <StatsBand />
      <Services />
      <PopularCourses />
      <JourneyTimeline />
      <WhyChooseUs />
      <Testimonials />
      <CounsellingStrip />
      <CtaBanner />
    </>
  );
}