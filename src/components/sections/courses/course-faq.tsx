import { FaqAccordion, type FaqItem } from "@/components/layout/faq-accordion";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";

const faqs: FaqItem[] = [
  {
    question: "Do I need prior coding experience?",
    answer: "No. Beginner courses start from zero. Each course page shows its level so you can pick the right starting point.",
  },
  {
    question: "Are classes online, offline or both?",
    answer:
      "It depends on the course. Each one is marked Online, Offline or Hybrid, and college programs are delivered on your campus.",
  },
  {
    question: "Will I get a certificate?",
    answer: "Yes. You receive a completion certificate, and internship tracks also include a letter of recommendation.",
  },
  {
    question: "Is placement support included?",
    answer:
      "Yes. Resume reviews, mock interviews and referrals to our hiring partners are part of the program. We guide you to every opportunity, but offers depend on your performance in selection rounds.",
  },
  {
    question: "What are the fees and batch dates?",
    answer: "[Add your fee structure and EMI options here]. Fill in the enrollment form on any course page and we'll share current batch dates and fees.",
  },
  {
    question: "Can I try a class before enrolling?",
    answer: "Absolutely. Book a free demo session and decide only after you've experienced our teaching.",
  },
];

export function CourseFaq() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="FAQ"
        title={
          <>
            Questions? <span className="gradient-text">Answered.</span>
          </>
        }
      />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <FaqAccordion items={faqs} defaultOpen="item-0" />
      </Reveal>
    </section>
  );
}
