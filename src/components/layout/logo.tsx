import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  const [first, ...rest] = site.name.split(" ");

  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid size-9 place-items-center rounded-xl border border-border bg-card font-heading text-sm font-bold shadow-[0_0_24px_-6px_rgba(103,232,249,0.5)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
        <span className="gradient-text">&lt;/&gt;</span>
      </span>
      <span className="font-heading text-lg font-semibold tracking-tight">
        {first} <span className="gradient-text">{rest.join(" ")}</span>
      </span>
    </Link>
  );
}