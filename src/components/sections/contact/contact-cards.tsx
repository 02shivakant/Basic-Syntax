import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { site, whatsappLink } from "@/data/site";

type Card = { icon: LucideIcon; title: string; value: string; hint: string; href: string; external?: boolean };

const strip = (s: string) => s.replace(/[[\]]/g, "");

export function ContactCards() {
  const cards: Card[] = [
    { icon: Phone, title: "Call us", value: site.phone, hint: "Talk to a counsellor", href: `tel:${site.phone.replace(/[^\d+]/g, "")}` },
    { icon: Mail, title: "Email us", value: site.email, hint: "We reply within a business day", href: `mailto:${strip(site.email)}` },
    { icon: MessageCircle, title: "WhatsApp", value: "Chat with us", hint: "Quick answers, fast replies", href: whatsappLink(), external: true },
    {
      icon: MapPin,
      title: "Visit us",
      value: site.address,
      hint: "Get directions",
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(strip(site.address))}`,
      external: true,
    },
  ];

  return (
    <section aria-label="Contact options" className="container pb-4">
      <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
        {cards.map(({ icon: Icon, title, value, hint, href, external }) => (
          <RevealItem key={title} className="h-full">
            <SpotlightCard className="h-full">
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl text-[#06080c]" style={{ background: "var(--gradient)" }}>
                    <Icon className="size-6" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-cyan" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 break-words text-sm font-medium">{value}</p>
                <p className="mt-auto pt-3 text-xs text-muted-foreground">{hint}</p>
              </a>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}