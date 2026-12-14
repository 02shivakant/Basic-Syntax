import { Check } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { SectionHeading } from "@/components/layout/section-heading";
import { GradientBlobs } from "@/components/motion/gradient-blobs";
import { Reveal } from "@/components/motion/reveal";

const perks = [
  "15-minute call with a career counsellor",
  "A personalised learning roadmap",
  "Course, internship and placement guidance",
  "No spam, no pressure",
];

export function CounsellingStrip() {
  return (
    <section id="counselling" className="relative overflow-hidden py-20 sm:py-28">
      <GradientBlobs intensity={0.07} />
      <div className="container relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Free counselling"
            title={
              <>
                Not sure where to <span className="gradient-text">start?</span>
              </>
            }
            description="Talk to a career counsellor, get a roadmap built for your goals, and choose the right course with zero pressure."
          />
          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm sm:text-base">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full text-[#06080c]" style={{ background: "var(--gradient)" }}>
                    <Check className="size-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal direction="right">
          <LeadForm
            type="counselling"
            title="Get your free counselling call"
            description="Share your details and we'll call you within 24 hours."
          />
        </Reveal>
      </div>
    </section>
  );
}