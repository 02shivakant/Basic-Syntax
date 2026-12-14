"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container grid min-h-[70dvh] place-items-center py-32 text-center">
      <div>
        <p className="gradient-text font-heading text-7xl font-extrabold sm:text-8xl">Oops</p>
        <h1 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">Something went wrong.</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          An unexpected error occurred. Try again, or head back home.
        </p>
        {error.digest && <p className="mt-3 font-mono text-xs text-muted-foreground">Error ID: {error.digest}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="gradient" size="lg" onClick={reset}>
            <RotateCcw /> Try again
          </Button>
          <Link href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}