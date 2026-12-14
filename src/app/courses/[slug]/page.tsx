import { Check, Clock, Laptop, Signal, Star } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/lead-form";
import { CtaBanner } from "@/components/layout/cta-banner";
import { FaqAccordion } from "@/components/layout/faq-accordion";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal, RevealItem, RevealStagger } from "@/components/motion/reveal";
import { CourseCard } from "@/components/sections/courses/course-card";
import { buttonVariants } from "@/components/ui/button";
import { courses, getCourse, type CourseLevel } from "@/data/courses";
import { JsonLd, courseJsonLd } from "@/components/seo/json-ld"
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return {
    title: course.title,
    description: course.summary,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

const audience: Record<CourseLevel, string[]> = {
  Beginner: [
    "Students starting from zero, with no prior experience needed",
    "Anyone building a first portfolio or switching into tech",
    "Learners who want a strong base before advanced topics",
  ],
  Intermediate: [
    "Students who know the basics and want job-ready depth",
    "Learners aiming for internships and campus placements",
    "Builders who want real projects and mentor feedback",
  ],
  Advanced: [
    "Candidates preparing for top product-company interviews",
    "Learners who want speed, accuracy and timed practice",
    "Anyone who wants honest feedback on every attempt",
  ],
  "All levels": [
    "Students from any branch or year",
    "Anyone who wants to perform better in selection rounds",
    "Learners who prefer guided, structured practice",
  ],
};

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const related = [
    ...courses.filter((c) => c.slug !== slug && c.category === course.category),
    ...courses.filter((c) => c.slug !== slug && c.category !== course.category),
  ].slice(0, 3);

  const facts = [
    { icon: Clock, label: "Duration", value: course.duration },
    { icon: Signal, label: "Level", value: course.level },
    { icon: Laptop, label: "Mode", value: course.mode },
    { icon: Star, label: "Rating", value: `${course.rating} · ${course.learners.toLocaleString("en-IN")} learners` },
  ];

  return (
    <>
      <JsonLd data={courseJsonLd(course)} />
      <PageHero
        align="left"
        eyebrow={course.category}
        title={course.title}
        description={course.summary}
        breadcrumbs={[{ label: "Courses", href: "/courses" }, { label: course.title }]}
      >
        <MagneticButton>
          <Link href="#enroll" className={buttonVariants({ variant: "gradient", size: "lg" })}>
            Enroll now
          </Link>
        </MagneticButton>
        <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Talk to a counsellor
        </Link>
      </PageHero>

      <section className="container pb-16 sm:pb-24">
        <Reveal>
          <dl className="glass grid grid-cols-2 gap-6 rounded-3xl p-6 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 text-brand-cyan">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="text-sm font-semibold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
          <div className="space-y-14">
            <div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">What you&apos;ll achieve</h2>
              <RevealStagger className="mt-6 grid gap-3 sm:grid-cols-2" stagger={0.07}>
                {course.outcomes.map((o) => (
                  <RevealItem key={o}>
                    <div className="glass flex h-full gap-3 rounded-2xl p-4">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[#06080c]" style={{ background: "var(--gradient)" }}>
                        <Check className="size-3.5" />
                      </span>
                      <p className="text-sm leading-relaxed">{o}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">Syllabus</h2>
              <Reveal className="mt-6">
                <FaqAccordion
                  numbered
                  defaultOpen="item-0"
                  items={course.syllabus.map((m) => ({
                    question: m.title,
                    answer: (
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {m.topics.map((t) => (
                          <li key={t} className="flex items-center gap-2.5">
                            <span className="size-1.5 shrink-0 rounded-full bg-brand-cyan" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    ),
                  }))}
                />
              </Reveal>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">Who it&apos;s for</h2>
              <Reveal className="mt-6">
                <ul className="space-y-3">
                  {audience[course.level].map((a) => (
                    <li key={a} className="flex items-start gap-3 text-muted-foreground">
                      <Check className="mt-1 size-4 shrink-0 text-brand-green" />
                      {a}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {course.tags.map((t) => (
                    <li key={t} className="rounded-full border border-border bg-white/5 px-3.5 py-1.5 text-xs font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          <aside id="enroll" className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start">
            <Reveal direction="right">
              <LeadForm
                type="contact"
                title="Enroll in this course"
                description="Get batch dates, fees and a free demo class."
                submitLabel="Request enrollment details"
                defaultValues={{
                  subject: course.title,
                  message: `I'd like to enroll in ${course.title}. Please share the batch dates and fees.`,
                }}
                className="[&_form]:grid-cols-1 [&_form>*]:col-span-1"
              />
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="container pb-8">
        <SectionHeading
          eyebrow="Keep exploring"
          title={
            <>
              You might also <span className="gradient-text">like</span>
            </>
          }
        />
        <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {related.map((c) => (
            <RevealItem key={c.slug} className="h-full">
              <CourseCard course={c} />
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      <CtaBanner />
    </>
  );
}
