"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, ChevronDown, Clock, MapPin, Search, SearchX, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { LeadForm } from "@/components/forms/lead-form";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { departments, jobTypes, jobs, workplaces, type Job } from "@/data/jobs";
import { cn } from "@/lib/utils";

const ALL = "all";

type FilterSelectProps = { label: string; plural: string; value: string; onChange: (v: string) => void; options: readonly string[] };

function FilterSelect({ label, plural, value, onChange, options }: FilterSelectProps) {
  const items = [{ value: ALL, label: `All ${plural}` }, ...options.map((o) => ({ value: o, label: o }))];

  return (
    <Select items={items} value={value} onValueChange={(v) => onChange(v ?? ALL)}>
      <SelectTrigger aria-label={label} className="h-12 w-full rounded-full border-border bg-white/[0.04] px-4 data-[size=default]:h-12">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="rounded-2xl border-border bg-popover/95 backdrop-blur-xl">
        {items.map((i) => (
          <SelectItem key={i.value} value={i.value}>
            {i.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const pill = "inline-flex items-center gap-1.5 rounded-full border border-border bg-white/5 px-2.5 py-1 text-xs text-muted-foreground";

function JobCard({ job, open, onToggle, onApply }: { job: Job; open: boolean; onToggle: () => void; onApply: () => void }) {
  const reduce = useReducedMotion();
  const panelId = `job-${job.id}`;

  return (
    <motion.li
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn("glass rounded-2xl transition-colors", open && "border-brand-cyan/40")}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center gap-4 rounded-2xl p-5 text-left sm:p-6"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-heading text-lg font-semibold">{job.title}</span>
          <span className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-1 text-xs font-semibold text-brand-cyan">
              {job.department}
            </span>
            <span className={pill}>
              <Clock className="size-3" /> {job.type}
            </span>
            <span className={pill}>
              <MapPin className="size-3" /> {job.workplace}
            </span>
            <span className={pill}>{job.experience}</span>
          </span>
        </span>
        <ChevronDown className={cn("size-5 shrink-0 transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-6 border-t border-border p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{job.summary}</p>
              <div className="grid gap-6 sm:grid-cols-2">
                {(
                  [
                    ["What you'll do", job.responsibilities],
                    ["What we're looking for", job.requirements],
                  ] as const
                ).map(([heading, items]) => (
                  <div key={heading}>
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider">{heading}</h4>
                    <ul className="space-y-2 text-sm">
                      {items.map((i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 size-4 shrink-0 text-brand-green" /> {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Button variant="gradient" onClick={onApply}>
                Apply for this role <ArrowRight />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function JobBoard() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState(ALL);
  const [type, setType] = useState(ALL);
  const [place, setPlace] = useState(ALL);
  const [openId, setOpenId] = useState<string | null>(null);
  const [applyRole, setApplyRole] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter(
      (j) =>
        (dept === ALL || j.department === dept) &&
        (type === ALL || j.type === type) &&
        (place === ALL || j.workplace === place) &&
        (!q || [j.title, j.summary, j.department].join(" ").toLowerCase().includes(q)),
    );
  }, [query, dept, type, place]);

  function reset() {
    setQuery("");
    setDept(ALL);
    setType(ALL);
    setPlace(ALL);
  }

  return (
    <section id="openings" className="container scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Open positions"
        title={
          <>
            Find your <span className="gradient-text">next role</span>
          </>
        }
        description="Search and filter our current openings. Tap a role to see the details."
      />

      <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="relative md:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles…"
            aria-label="Search roles"
            className="h-12 rounded-full border-border bg-white/[0.04] pl-12 pr-10 focus-visible:border-brand-cyan/60"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-white/10"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <FilterSelect label="Department" plural="departments" value={dept} onChange={setDept} options={departments} />
        <FilterSelect label="Type" plural="types" value={type} onChange={setType} options={jobTypes} />
        <FilterSelect label="Workplace" plural="workplaces" value={place} onChange={setPlace} options={workplaces} />
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {results.length} open {results.length === 1 ? "role" : "roles"}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 space-y-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((j) => (
              <JobCard
                key={j.id}
                job={j}
                open={openId === j.id}
                onToggle={() => setOpenId((cur) => (cur === j.id ? null : j.id))}
                onApply={() => setApplyRole(j.title)}
              />
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="glass mx-auto mt-6 max-w-md rounded-3xl p-10 text-center">
          <SearchX className="mx-auto size-10 text-brand-cyan" />
          <h3 className="mt-4 font-heading text-xl font-semibold">No matching roles</h3>
          <p className="mt-2 text-sm text-muted-foreground">Try different filters, or send us an open application.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={reset}>
              Reset filters
            </Button>
            <Button variant="gradient" asChild>
              <Link href="#open-application">Open application</Link>
            </Button>
          </div>
        </div>
      )}

      <Dialog open={applyRole !== null} onOpenChange={(o) => !o && setApplyRole(null)}>
        <DialogContent
          data-lenis-prevent
          className="max-h-[90dvh] gap-0 overflow-y-auto rounded-3xl border-border bg-background/95 p-6 backdrop-blur-xl sm:max-w-2xl sm:p-8"
        >
          <DialogHeader className="mb-6 text-left">
            <DialogTitle className="font-heading text-2xl font-bold">Apply for {applyRole}</DialogTitle>
            <DialogDescription>Share your details and resume. We&apos;ll reach out if there&apos;s a fit.</DialogDescription>
          </DialogHeader>
          {applyRole && <LeadForm key={applyRole} type="job" compact defaultValues={{ role: applyRole }} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}