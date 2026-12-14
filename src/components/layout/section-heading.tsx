import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

const line = { background: "var(--gradient)" };

export function SectionHeading({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) {
  const center = align === "center";

  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <Reveal>
        <span className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em]">
          <span aria-hidden className="h-px w-6" style={line} />
          <span className="gradient-text">{eyebrow}</span>
          {center && <span aria-hidden className="h-px w-6" style={line} />}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-heading text-3xl font-bold sm:text-5xl">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}