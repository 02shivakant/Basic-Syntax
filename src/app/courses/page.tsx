import type { Metadata } from "next";
import { CtaBanner } from "@/components/layout/cta-banner";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { CourseExplorer } from "@/components/sections/courses/course-explorer";
import { CourseFaq } from "@/components/sections/courses/course-faq";
import { Roadmaps } from "@/components/sections/courses/roadmaps";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Job-ready courses in programming, web development, DSA, data & AI, DevOps and aptitude, with live projects and placement support.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        breadcrumbs={[{ label: "Courses" }]}
        title={
          <>
            Courses that <span className="gradient-text">get you hired</span>
          </>
        }
        description="Mentor-led programs built around real projects, mock interviews and placement support. Pick your skill, start your journey."
      />
      <section className="container pb-16 sm:pb-24">
        <Reveal>
          <CourseExplorer />
        </Reveal>
      </section>
      <Roadmaps />
      <CourseFaq />
      <CtaBanner />
    </>
  );
}
