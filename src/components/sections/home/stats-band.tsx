import { Building2, Handshake, TrendingUp, Users } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";

// Dummy numbers: replace with your real figures.
const stats = [
  { icon: Users, value: 12000, suffix: "+", label: "Students trained" },
  { icon: Building2, value: 50, suffix: "+", label: "Colleges covered" },
  { icon: Handshake, value: 100, suffix: "+", label: "Hiring partners" },
  { icon: TrendingUp, value: 92, suffix: "%", label: "Placement rate" },
];

export function StatsBand() {
  return (
    <section aria-label="Our impact" className="container py-10">
      <Reveal direction="zoom">
        <dl className="glass grid grid-cols-2 gap-y-8 rounded-3xl px-4 py-10 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {stats.map(({ icon: Icon, value, suffix, label }) => (
            <div key={label} className="flex flex-col items-center px-4 text-center">
              <Icon className="mb-3 size-6 text-brand-cyan" />
              <dd className="order-1 font-heading text-4xl font-bold sm:text-5xl">
                <CountUp to={value} suffix={suffix} className="gradient-text" />
              </dd>
              <dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}