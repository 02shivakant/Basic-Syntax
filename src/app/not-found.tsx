import type { Metadata } from "next";
import Link from "next/link";
import { GradientBlobs } from "@/components/motion/gradient-blobs";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-32 text-center">
      <GradientBlobs intensity={0.1} />
      <div aria-hidden className="bg-grid absolute inset-0" />

      <div className="relative">
        <Reveal direction="zoom">
          <p className="gradient-text font-heading text-[7rem] font-extrabold leading-none sm:text-[11rem]">
            404
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 font-heading text-2xl font-bold sm:text-4xl">This page threw an exception.</h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            The route you're looking for doesn't exist or was moved. Let's get you back on track.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-border bg-card/70 p-4 text-left font-mono text-sm">
            <span className="text-brand-cyan">throw</span> <span className="text-brand-green">new</span>{" "}
            Error(<span className="text-brand-blue">&quot;404: page not found&quot;</span>);
          </div>
        </Reveal>
        <Reveal delay={0.26}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className={buttonVariants({ variant: "gradient", size: "lg" })}>
              Back to home
            </Link>
            <Link href="/courses" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Explore courses
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}