import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { GradientBlobs } from "@/components/motion/gradient-blobs";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  title: ReactNode;
  eyebrow?: string;
  description?: string;
  /** Home is added automatically; list the rest, ending with the current page. */
  breadcrumbs?: Crumb[];
  align?: "left" | "center";
  className?: string;
  /** Optional action buttons or extras */
  children?: ReactNode;
};

export function PageHero({
  title,
  eyebrow,
  description,
  breadcrumbs = [],
  align = "center",
  className,
  children,
}: PageHeroProps) {
  const centered = align === "center";
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }, ...breadcrumbs];

  return (
    <section className={cn("relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44", className)}>
      <GradientBlobs intensity={0.1} />
      <div aria-hidden className="bg-grid absolute inset-0" />

      <div className={cn("container relative", centered && "text-center")}>
        {breadcrumbs.length > 0 && (
          <Reveal>
            <nav aria-label="Breadcrumb" className={cn("mb-6", centered && "flex justify-center")}>
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                {crumbs.map((c, i) => {
                  const last = i === crumbs.length - 1;
                  return (
                    <li key={c.label} className="flex items-center gap-1.5">
                      {c.href && !last ? (
                        <Link href={c.href} className="transition-colors hover:text-foreground">
                          {c.label}
                        </Link>
                      ) : (
                        <span aria-current={last ? "page" : undefined} className={last ? "text-foreground" : ""}>
                          {c.label}
                        </span>
                      )}
                      {!last && <ChevronRight className="size-3.5" />}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </Reveal>
        )}

        {eyebrow && (
          <Reveal delay={0.05}>
            <span className="mb-5 inline-flex rounded-full border border-border bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
              <span className="gradient-text">{eyebrow}</span>
            </span>
          </Reveal>
        )}

        <Reveal delay={0.12}>
          <h1
            className={cn(
              "font-heading text-4xl font-bold sm:text-6xl",
              centered && "mx-auto max-w-4xl",
            )}
          >
            {title}
          </h1>
        </Reveal>

        {description && (
          <Reveal delay={0.2}>
            <p
              className={cn(
                "mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg",
                centered && "mx-auto",
              )}
            >
              {description}
            </p>
          </Reveal>
        )}

        {children && (
          <Reveal delay={0.28}>
            <div className={cn("mt-8 flex flex-wrap gap-3", centered && "justify-center")}>{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}