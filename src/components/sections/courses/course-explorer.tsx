"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SearchX, X } from "lucide-react";
import { useMemo, useState } from "react";
import { CourseCard } from "@/components/sections/courses/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { courseCategories, courses, type CourseCategory } from "@/data/courses";
import { cn } from "@/lib/utils";

type Filter = "All" | CourseCategory;
const filters: Filter[] = ["All", ...courseCategories];

export function CourseExplorer() {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (!q) return true;
      return [c.title, c.summary, c.category, ...c.tags].join(" ").toLowerCase().includes(q);
    });
  }, [query, category]);

  function reset() {
    setQuery("");
    setCategory("All");
  }

  return (
    <div>
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses, e.g. React, Python, DSA…"
          aria-label="Search courses"
          className="h-14 rounded-full border-border bg-white/[0.04] pl-13 pr-12 text-base focus-visible:border-brand-cyan/60"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-white/10 hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label="Filter by category"
        className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {filters.map((f) => {
          const active = f === category;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(f)}
              className={cn(
                "relative isolate shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-transparent text-[#06080c]"
                  : "border-border bg-white/[0.03] text-muted-foreground hover:border-brand-cyan/40 hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="course-chip"
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: "var(--gradient)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {f}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-6 text-center text-sm text-muted-foreground">
        Showing {results.length} of {courses.length} courses
      </p>

      {results.length > 0 ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((c) => (
              <motion.li
                key={c.slug}
                layout={!reduce}
                className="h-full"
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <CourseCard course={c} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="glass mx-auto mt-8 max-w-md rounded-3xl p-10 text-center">
          <SearchX className="mx-auto size-10 text-brand-cyan" />
          <h3 className="mt-4 font-heading text-xl font-semibold">No courses found</h3>
          <p className="mt-2 text-sm text-muted-foreground">Try a different keyword or clear the filters.</p>
          <Button variant="outline" className="mt-6" onClick={reset}>
            Reset filters
          </Button>
        </div>
      )}
    </div>
  );
}
