import Link from "next/link";
import { FaqAccordion, type FaqItem } from "@/components/layout/faq-accordion";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";

const faqs: FaqItem[] = [
  {
    question: "How quickly will you reply?",
    answer: "We respond to every message within one business day. For faster answers, message us on WhatsApp.",
  },
  {
    question: "Can I attend a demo class before enrolling?",
    answer: "Yes. Choose the free demo option in the form or use the Book Free Demo button and we'll share the next available session.",
  },
  {
    question: "I'm from a college. How do we partner with you?",
    answer: (
      <>
        Visit our{" "}
        <Link href="/colleges#invite" className="font-medium text-brand-cyan underline-offset-4 hover:underline">
          For Colleges
        </Link>{" "}
        page and fill in the campus enquiry form. Our campus team will contact you within two working days.
      </>
    ),
  },
  {
    question: "Where can I see current fees and batch dates?",
    answer: "Fees and batches vary by course and change each intake. Send us your course of interest and we'll share current details.",
  },
  {
    question: "Do you offer online sessions?",
    answer: "Yes. Many of our courses and internships run online or in hybrid mode. Each course page shows its mode.",
  },
];

export function ContactFaq() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="FAQ"
        title={
          <>
            Quick answers <span className="gradient-text">before you ask</span>
          </>
        }
      />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <FaqAccordion items={faqs} defaultOpen="item-0" />
      </Reveal>
    </section>
  );
}