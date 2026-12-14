"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export function Testimonials() {
  const reduce = useReducedMotion();
  const plugins = useMemo(
    () => (reduce ? [] : [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]),
    [reduce],
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, plugins);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    const onInit = () => {
      setSnaps(emblaApi.scrollSnapList());
      onSelect();
    };
    onInit();
    emblaApi.on("select", onSelect).on("reInit", onInit);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onInit);
    };
  }, [emblaApi]);

  const arrow =
    "grid size-11 place-items-center rounded-full border border-border bg-white/5 transition-colors hover:border-brand-cyan/60 hover:text-brand-cyan";

  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Student stories"
          title={
            <>
              Real students. <span className="gradient-text">Real offers.</span>
            </>
          }
          description="Hear from learners who went from nervous beginners to confident professionals."
        />

        <Reveal className="mt-14" delay={0.1}>
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-5 flex cursor-grab touch-pan-y active:cursor-grabbing">
              {testimonials.map((t) => (
                <div key={t.name} className="min-w-0 flex-[0_0_100%] pl-5 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                  <article className="glass flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <Quote className="size-8 text-brand-cyan/60" />
                    <div className="mt-4 flex gap-0.5" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-4 fill-brand-green text-brand-green" />
                      ))}
                    </div>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed">“{t.quote}”</p>
                    <footer className="mt-6 flex items-center gap-3">
                      <span
                        className="grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-[#06080c]"
                        style={{ background: "var(--gradient)" }}
                      >
                        {initials(t.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{t.name}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {t.role} · {t.college}
                        </p>
                      </div>
                    </footer>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {snaps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === selected}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === selected ? "w-8 bg-brand-cyan" : "w-2 bg-white/20 hover:bg-white/40",
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous testimonial" onClick={() => emblaApi?.scrollPrev()} className={arrow}>
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" aria-label="Next testimonial" onClick={() => emblaApi?.scrollNext()} className={arrow}>
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}