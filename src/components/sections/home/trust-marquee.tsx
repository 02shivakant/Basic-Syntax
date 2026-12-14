import { Building2, GraduationCap, type LucideIcon } from "lucide-react";
import { Marquee } from "@/components/motion/marquee";
import { hiringCompanies, partnerColleges } from "@/data/partners";

function Chip({ name, icon: Icon }: { name: string; icon: LucideIcon }) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap font-heading text-base font-semibold text-muted-foreground/80 transition-colors hover:text-foreground sm:text-lg">
      <Icon className="size-5 text-brand-cyan/70" />
      {name}
    </span>
  );
}

export function TrustMarquee() {
  return (
    <section aria-label="Partner colleges and hiring companies" className="py-14">
      <p className="mb-8 px-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        Trusted by students from leading colleges · Hired by growing companies
      </p>
      <div className="space-y-5">
        <Marquee speed={38}>
          {partnerColleges.map((n) => (
            <Chip key={n} name={n} icon={GraduationCap} />
          ))}
        </Marquee>
        <Marquee direction="right" speed={38}>
          {hiringCompanies.map((n) => (
            <Chip key={n} name={n} icon={Building2} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}