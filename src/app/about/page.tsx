import type { Metadata } from "next";
import { CtaBanner } from "@/components/layout/cta-banner";
import { PageHero } from "@/components/layout/page-hero";
import { Milestones } from "@/components/sections/about/milestones";
import { Story } from "@/components/sections/about/story";
import { Team } from "@/components/sections/about/team";
import { Values } from "@/components/sections/about/values";

export const metadata: Metadata = {
  title: "About",
  description:
    "Basic Syntax helps students become skilled, confident and hired through campus training, internships and placement guidance.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        breadcrumbs={[{ label: "About" }]}
        title={
          <>
            We turn <span className="gradient-text">potential into placements</span>
          </>
        }
        description="Basic Syntax is a training and placement partner for students and colleges, built on practice, mentorship and honesty."
      />
      <Story />
      <Milestones />
      <Values />
      <Team />
      <CtaBanner />
    </>
  );
}