import { ArrowRight, Briefcase, Check, Code2, GraduationCap, Rocket } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { TiltCard } from "@/components/motion/tilt-card";

const services = [
  {
    icon: GraduationCap,
    title: "College Training",
    description: "Semester programs and bootcamps delivered on your campus by industry trainers.",
    points: ["On-campus sessions", "Faculty development", "Placement drives"],
    href: "/colleges",
  },
  {
    icon: Code2,
    title: "Skill Courses",
    description: "Job-ready courses in programming, web development, DSA, data and DevOps.",
    points: ["Live + recorded classes", "Hands-on projects", "Certification"],
    href: "/courses",
  },
  {
    icon: Briefcase,
    title: "Internships",
    description: "Work on live projects with mentors and earn real experience before graduation.",
    points: ["Live projects", "Certificate + LOR", "PPO opportunities"],
    href: "/internships",
  },
  {
    icon: Rocket,
    title: "Placement Guidance",
    description: "Resume reviews, aptitude prep, mock interviews and referrals until you're hired.",
    points: ["Resume building", "Mock interviews", "Referrals"],
    href: "/placements",
  },
];

export function Services() {
  return (
    <section className="container py-20 sm:py-28">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Everything you need to go from <span className="gradient-text">classroom to career</span>
          </>
        }
        description="Four programs, one mission: make every student confident, skilled and hired."
      />

      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
        {services.map(({ icon: Icon, title, description, points, href }, i) => (
          <RevealItem key={title} className="h-full">
            <TiltCard className="h-full" max={6}>
              <SpotlightCard className="h-full">
                <Link href={href} className="group flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between">
                    <span
                      className="grid size-12 place-items-center rounded-xl text-[#06080c]"
                      style={{ background: "var(--gradient)" }}
                    >
                      <Icon className="size-6" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {points.map((p) => (
                      <li key={p} className="flex items-center gap-2">
                        <Check className="size-4 text-brand-green" /> {p}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-cyan">
                    Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </SpotlightCard>
            </TiltCard>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}