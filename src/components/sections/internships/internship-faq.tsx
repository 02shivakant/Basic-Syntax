import { FaqAccordion, type FaqItem } from "@/components/layout/faq-accordion";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";

const faqs: FaqItem[] = [
  {
    question: "Who can apply?",
    answer: "Students from any branch and year, as well as recent graduates. Each track lists the skills you'll build, and no track needs prior experience.",
  },
  {
    question: "Is the internship paid?",
    answer: "[Add your stipend policy here, e.g. unpaid learning internship, or merit-based stipend for top performers.]",
  },
  {
    question: "Is it online or in person?",
    answer: "Each track is marked Online or Hybrid. Online sessions run live, so you can join from anywhere.",
  },
  {
    question: "How much time do I need to commit?",
    answer: "About 10–12 hours a week, scheduled around your classes and exams.",
  },
  {
    question: "Will I get a certificate and a recommendation letter?",
    answer: "Everyone who completes the program gets a certificate. Letters of recommendation are available on internships of two months or longer.",
  },
  {
    question: "Is a pre-placement offer guaranteed?",
    answer: "No. Strong performers on longer tracks are considered for pre-placement offers, but offers depend on your performance and openings at the time.",
  },
];

export function InternshipFaq() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="FAQ"
        title={
          <>
            Internship questions, <span className="gradient-text">answered</span>
          </>
        }
      />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <FaqAccordion items={faqs} defaultOpen="item-0" />
      </Reveal>
    </section>
  );
}