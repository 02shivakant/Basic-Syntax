"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { GradientBlobs } from "@/components/motion/gradient-blobs";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ctaLink, whatsappLink } from "@/data/site";

type Action = { label: string; href: string; external?: boolean };

type CtaBannerProps = {
  title?: ReactNode;
  description?: string;
  primary?: Action;
  secondary?: Action;
};

export function CtaBanner({
  title = (
    <>
      Ready to <span className="gradient-text">compile your career?</span>
    </>
  ),
  description = "Book a free demo session and see how Basic Syntax turns skills into offers.",
  primary = ctaLink,
  secondary = { label: "Chat on WhatsApp", href: whatsappLink(), external: true },
}: CtaBannerProps) {
  const reduce = useReducedMotion();

  return (
    <section className="container py-16 sm:py-24">
      <Reveal direction="zoom">
        <div className="relative overflow-hidden rounded-[2rem] p-px">
          <div aria-hidden className="absolute inset-0 grid place-items-center">
            <motion.div
              className="aspect-square w-[180%]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0 55%, #8ec5ff, #67e8f9, #86f7c3, transparent)",
              }}
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-bg-2 px-6 py-14 text-center sm:px-12 sm:py-20">
            <GradientBlobs intensity={0.08} />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-bold sm:text-5xl">{title}</h2>
              <p className="mt-5 text-base text-muted-foreground sm:text-lg">{description}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <MagneticButton>
                  <Link href={primary.href} className={buttonVariants({ variant: "gradient", size: "lg" })}>
                    {primary.label}
                  </Link>
                </MagneticButton>
                <Link
                  href={secondary.href}
                  target={secondary.external ? "_blank" : undefined}
                  rel={secondary.external ? "noopener noreferrer" : undefined}
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  {secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}