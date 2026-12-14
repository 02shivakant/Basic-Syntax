import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { site, socials } from "@/data/site";

// Paste your Google Maps embed URL here (must start with https://).
const MAP_EMBED_URL = "[MAP EMBED URL]";
const hasMap = MAP_EMBED_URL.startsWith("https://");

export function MapHours() {
  return (
    <div className="space-y-5">
      <div className="glass relative aspect-[4/3] overflow-hidden rounded-3xl">
        {hasMap ? (
          <iframe
            src={MAP_EMBED_URL}
            title={`${site.name} location map`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full border-0 [filter:invert(92%)_hue-rotate(180deg)_contrast(0.9)]"
          />
        ) : (
          <div className="grid size-full place-items-center">
            <div aria-hidden className="bg-grid absolute inset-0" />
            <div className="relative text-center">
              <span className="relative mx-auto grid size-14 place-items-center rounded-full text-[#06080c]" style={{ background: "var(--gradient)" }}>
                <span className="absolute inset-0 animate-ping rounded-full opacity-40" style={{ background: "var(--gradient)" }} />
                <MapPin className="relative size-6" />
              </span>
              <p className="mt-4 font-heading font-semibold">Map coming soon</p>
              <p className="mt-1 px-6 text-xs text-muted-foreground">Add your embed URL in map-hours.tsx</p>
            </div>
          </div>
        )}
      </div>

      <div className="glass flex items-start gap-4 rounded-2xl p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 text-brand-cyan">
          <Clock className="size-5" />
        </span>
        <div>
          <h3 className="font-heading font-semibold">Office hours</h3>
          <p className="mt-1 text-sm text-muted-foreground">{site.hours}</p>
          <p className="mt-1 text-xs text-muted-foreground">We reply to every message within one business day.</p>
        </div>
      </div>

      <div className="glass rounded-2xl p-5">
        <h3 className="font-heading font-semibold">Follow us</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/5 px-3.5 py-2 text-sm transition-colors hover:border-brand-cyan/60 hover:text-brand-cyan"
              >
                {s.label} <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}