import { Mail } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";

// Placeholders: replace names, roles and links.
const team = [
  { name: "Shivakant Pandey", role: "Founder & CEO", linkedin: "https://linkedin.com/in/[handle]", email: "[email]" , image:"/Profile-pic.jpg"},
  { name: "Abhinav Gupta", role: "Head of Training", linkedin: "https://linkedin.com/in/[handle]", email: "[email]"  , image:"/ABHI.jpeg" },
  { name: "Mayank Acharya", role: "Head of Placements", linkedin: "https://linkedin.com/in/[handle]", email: "[email]" , image:"/Profile-pic.jpg"},
  { name: "Anisha", role: "Head of Campus Relations", linkedin: "https://linkedin.com/in/[handle]", email: "[email]" , image:"/Profile-pic.jpg"},
];

const iconBtn =
  "grid size-9 place-items-center rounded-full bg-white/15 text-foreground backdrop-blur transition-colors hover:bg-white hover:text-[#06080c]";

export function Team() {
  return (
    <section className="container py-16 sm:py-24">
      <SectionHeading
        eyebrow="The team"
        title={
          <>
            The people behind <span className="gradient-text">your success</span>
          </>
        }
        description="Trainers, mentors and operators who've been where you want to go."
      />
      <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
        {team.map((m, i) => (
          <RevealItem key={`${m.role}-${i}`}>
            <article className="group glass overflow-hidden rounded-2xl">
              <div className="relative grid aspect-[4/5] place-items-center overflow-hidden bg-surface-2">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-45"
                  style={{ background: "var(--gradient)" }}
                />
                <img
                    src={m.image}
                    alt={m.name}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-2 p-4 transition-transform duration-300 group-focus-within:translate-y-0 group-hover:translate-y-0">
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className={iconBtn}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a href={`mailto:${m.email}`} aria-label={`Email ${m.name}`} className={iconBtn}>
                    <Mail className="size-4" />
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}