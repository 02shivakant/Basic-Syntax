"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { stories } from "@/data/placements";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export function SuccessStories() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };
    update();
    emblaApi.on("select", update).on("reInit", update).on("scroll", update);
    return () => {
      emblaApi.off("select", update).off("reInit", update).off("scroll", update);
    };
  }, [emblaApi]);

  const arrow =
    "grid size-11 place-items-center rounded-full border border-border bg-white/5 transition-colors hover:border-brand-cyan/60 hover:text-brand-cyan disabled:pointer-events-none disabled:opacity-35";

  return (
    <section className="py-16 sm:py-24">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Success stories"
            title={
              <>
                They started where <span className="gradient-text">you are</span>
              </>
            }
            description="Drag to explore. Every story began with a student who wasn't sure they could."
          />
          <div className="flex gap-2">
            <button type="button" aria-label="Previous story" disabled={!canPrev} onClick={() => emblaApi?.scrollPrev()} className={arrow}>
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next story" disabled={!canNext} onClick={() => emblaApi?.scrollNext()} className={arrow}>
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <Reveal className="mt-12" delay={0.1}>
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-5 flex cursor-grab touch-pan-y active:cursor-grabbing">
              {stories.map((s) => (
                <div key={s.name} className="min-w-0 flex-[0_0_88%] pl-5 sm:flex-[0_0_46%] lg:flex-[0_0_31%]">
                  <article className="glass flex h-full flex-col rounded-2xl p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="grid size-14 place-items-center rounded-2xl font-heading text-lg font-bold text-[#06080c]"
                        style={{ background: "var(--gradient)" }}
                      >
                        {initials(s.name)}
                      </span>
                      <span className="rounded-full border border-brand-green/40 bg-brand-green/10 px-3 py-1 text-xs font-semibold text-brand-green">
                        {s.pkg}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold">{s.name}</h3>
                    <p className="text-sm text-muted-foreground">{s.college}</p>

                    <div className="mt-5 space-y-2 rounded-xl border border-border bg-white/[0.03] p-3.5 text-sm">
                      <p className="text-muted-foreground">
                        <span className="mr-2 text-xs font-semibold uppercase tracking-wider">Before</span>
                        {s.before}
                      </p>
                      <p className="flex items-start gap-2">
                        <ArrowRight className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                        <span>
                          <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-brand-green">After</span>
                          {s.role} at {s.company}
                        </span>
                      </p>
                    </div>

                    <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">“{s.quote}”</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}