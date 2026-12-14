import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ContactCards } from "@/components/sections/contact/contact-cards";
import { ContactFaq } from "@/components/sections/contact/contact-faq";
import { MapHours } from "@/components/sections/contact/map-hours";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to ${site.name} about courses, internships, placement guidance or campus training. We reply within one business day.`,
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ course?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const { course: raw } = await searchParams;
  const course = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 100) || undefined;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        breadcrumbs={[{ label: "Contact" }]}
        title={
          <>
            Let&apos;s talk about <span className="gradient-text">your future</span>
          </>
        }
        description="Questions about courses, internships, placements or campus training? Send a message and a real person will reply."
      />

      <ContactCards />

      <section id="message" className="container scroll-mt-24 py-16 sm:py-24">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <Reveal>
            {course && (
              <p className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-2 text-sm">
                <span className="text-muted-foreground">Enquiring about</span>
                <span className="truncate font-semibold text-brand-cyan">{course}</span>
              </p>
            )}
            <LeadForm
              key={course ?? "general"}
              type="contact"
              title="Send us a message"
              description="Fill in the form and we'll get back to you within one business day."
              defaultValues={
                course ? { subject: course, message: `Hi! I'd like to know more about ${course}.` } : undefined
              }
            />
          </Reveal>

          <Reveal direction="right">
            <MapHours />
          </Reveal>
        </div>
      </section>

      <ContactFaq />
    </>
  );
}