import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { CourseCard } from "@/components/sections/courses/course-card";
import { getFeaturedCourses } from "@/data/courses";

export function PopularCourses() {
  const courses = getFeaturedCourses().slice(0, 6);

  return (
    <section className="container py-20 sm:py-28">
      <SectionHeading
        eyebrow="Popular courses"
        title={
          <>
            Pick a course. <span className="gradient-text">Build your edge.</span>
          </>
        }
        description="Job-ready programs designed with industry mentors, with live projects, mock interviews and placement support built in."
      />

      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {courses.map((course) => (
          <RevealItem key={course.slug} className="h-full">
            <CourseCard course={course} />
          </RevealItem>
        ))}
      </RevealStagger>

      <Reveal className="mt-12 text-center">
        <Link href="/courses" className={buttonVariants({ variant: "outline", size: "lg" })}>
          View all courses <ArrowRight />
        </Link>
      </Reveal>
    </section>
  );
}