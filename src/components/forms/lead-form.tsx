"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, FileText, Loader2, Send, Upload } from "lucide-react";
import { useId, useRef, useState, type ChangeEvent } from "react";
import { Controller, useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  durationOptions,
  fieldErrorsFrom,
  interestOptions,
  leadSchemas,
  programOptions,
  strengthOptions,
  subjectOptions,
  trackOptions,
  validateResume,
  yearOptions,
  type LeadType,
} from "@/lib/validations";

type FormType = Exclude<LeadType, "newsletter">;
type FormValues = Record<string, string>;
type FieldDef = {
  name: string;
  label: string;
  kind?: "text" | "email" | "tel" | "textarea" | "select";
  options?: readonly string[];
  full?: boolean;
  autoComplete?: string;
};
type FormConfig = { fields: FieldDef[]; submit: string; successTitle: string; successText: string; resume?: boolean };
type ApiResult = { ok: boolean; message?: string; fieldErrors?: Record<string, string> };

const NAME: FieldDef = { name: "name", label: "Full name", autoComplete: "name" };
const EMAIL: FieldDef = { name: "email", label: "Email address", kind: "email", autoComplete: "email" };
const PHONE: FieldDef = { name: "phone", label: "Mobile number", kind: "tel", autoComplete: "tel" };

const FORMS: Record<FormType, FormConfig> = {
  counselling: {
    fields: [
      NAME,
      PHONE,
      { name: "interest", label: "I'm interested in", kind: "select", options: interestOptions, full: true },
    ],
    submit: "Request a free call",
    successTitle: "Request received!",
    successText: "Our counsellor will call you within 24 hours.",
  },
  contact: {
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: "subject", label: "Subject", kind: "select", options: subjectOptions },
      { name: "message", label: "How can we help?", kind: "textarea", full: true },
    ],
    submit: "Send message",
    successTitle: "Message sent!",
    successText: "Thanks for reaching out. We'll reply within one business day.",
  },
  internship: {
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: "college", label: "College / University" },
      { name: "year", label: "Current year", kind: "select", options: yearOptions },
      { name: "track", label: "Internship track", kind: "select", options: trackOptions },
      { name: "duration", label: "Preferred duration", kind: "select", options: durationOptions },
      { name: "resumeLink", label: "Resume or LinkedIn link (optional)" },
    ],
    submit: "Apply for internship",
    successTitle: "Application submitted!",
    successText: "Our team will review it and reach out with the next steps.",
  },
  college: {
    fields: [
      { name: "collegeName", label: "College name" },
      { name: "contactPerson", label: "Contact person", autoComplete: "name" },
      PHONE,
      EMAIL,
      { name: "strength", label: "Student strength", kind: "select", options: strengthOptions },
      { name: "program", label: "Program of interest", kind: "select", options: programOptions },
      { name: "message", label: "Anything else we should know? (optional)", kind: "textarea", full: true },
    ],
    submit: "Invite us to your campus",
    successTitle: "Thanks for reaching out!",
    successText: "Our campus team will contact you within 2 working days.",
  },
  job: {
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: "role", label: "Role applying for" },
      { name: "message", label: "Cover note (optional)", kind: "textarea", full: true },
    ],
    resume: true,
    submit: "Submit application",
    successTitle: "Application received!",
    successText: "We'll review your profile and get in touch if there's a fit.",
  },
};

function makeResolver(type: FormType): Resolver<FormValues> {
  return async (values) => {
    const parsed = leadSchemas[type].safeParse({ ...values, type });
    if (parsed.success) return { values, errors: {} };
    const errors: FieldErrors<FormValues> = {};
    for (const [key, msg] of Object.entries(fieldErrorsFrom(parsed.error))) {
      errors[key] = { type: "validation", message: msg };
    }
    return { values: {}, errors };
  };
}

const control =
  "peer h-14 rounded-2xl border-border bg-white/[0.04] px-4 pb-1 pt-5 text-base focus-visible:border-brand-cyan/60 focus-visible:ring-brand-cyan/20";
const floatLabel =
  "pointer-events-none absolute left-4 top-[1.1rem] origin-left text-sm text-muted-foreground transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px]";

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 overflow-hidden px-1 pt-1.5 text-xs text-destructive"
        >
          <AlertCircle className="size-3.5 shrink-0" />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function SuccessState({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: reduce ? false : { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 0.6, delay: reduce ? 0 : delay, ease: "easeOut" as const },
  });

  return (
    <motion.div
      role="status"
      initial={reduce ? false : { opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center px-4 py-10 text-center"
    >
      <svg viewBox="0 0 52 52" className="size-24" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <motion.circle cx="26" cy="26" r="23" stroke="#86f7c3" {...draw(0)} />
        <motion.path d="M15 27l8 8 14-16" stroke="#67e8f9" {...draw(0.45)} />
      </svg>
      <h3 className="mt-6 font-heading text-2xl font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-muted-foreground">{text}</p>
      <Button variant="outline" className="mt-6" onClick={onReset}>
        Send another response
      </Button>
    </motion.div>
  );
}

type LeadFormProps = {
  type: FormType;
  /** Prefill by field name, e.g. { subject: "Full Stack Development" } */
  defaultValues?: Record<string, string>;
  title?: string;
  description?: string;
  submitLabel?: string;
  /** No card chrome or header; for embedding inside other sections */
  compact?: boolean;
  className?: string;
  onSuccess?: () => void;
};

export function LeadForm({
  type,
  defaultValues,
  title,
  description,
  submitLabel,
  compact = false,
  className,
  onSuccess,
}: LeadFormProps) {
  const cfg = FORMS[type];
  const uid = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [resume, setResume] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const initial: FormValues = {
    ...Object.fromEntries(cfg.fields.map((f) => [f.name, defaultValues?.[f.name] ?? ""])),
    website: "",
  };

  const {
    register,
    control: rhfControl,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: makeResolver(type), defaultValues: initial, mode: "onTouched" });

  const submit = handleSubmit(async (values) => {
    if (cfg.resume) {
      const err = validateResume(resume);
      if (err || !resume) {
        setResumeError(err);
        return;
      }
    }

    try {
      let res: Response;
      if (cfg.resume && resume) {
        const fd = new FormData();
        for (const [k, v] of Object.entries(values)) fd.append(k, v ?? "");
        fd.append("type", type);
        fd.append("resume", resume);
        res = await fetch("/api/lead", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, type }),
        });
      }

      const data = (await res.json().catch(() => null)) as ApiResult | null;
      if (!res.ok || !data?.ok) {
        for (const [k, m] of Object.entries(data?.fieldErrors ?? {})) {
          if (k === "resume") setResumeError(m);
          else setError(k, { message: m });
        }
        toast.error(data?.message ?? "Something went wrong. Please try again.");
        return;
      }

      setDone(true);
      onSuccess?.();
    } catch {
      toast.error("Network error. Please check your connection and try again.");
    }
  });

  function resetAll() {
    reset(initial);
    setResume(null);
    setResumeError(null);
    setDone(false);
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    const err = file ? validateResume(file) : null;
    setResume(err ? null : file);
    setResumeError(err);
    if (err) e.target.value = "";
  }

  return (
    <div className={cn(!compact && "glass rounded-3xl p-6 sm:p-8", className)}>
      {!compact && (title || description) && !done && (
        <div className="mb-6">
          {title && <h3 className="font-heading text-2xl font-bold">{title}</h3>}
          {description && <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <SuccessState key="done" title={cfg.successTitle} text={cfg.successText} onReset={resetAll} />
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            noValidate
            exit={{ opacity: 0, y: -8 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {/* honeypot: hidden from people, bots fill it */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
            </div>

            {cfg.fields.map((f) => {
              const id = `${uid}-${f.name}`;
              const msg = errors[f.name]?.message;
              const common = {
                id,
                placeholder: " ",
                "aria-invalid": msg ? true : undefined,
                "aria-describedby": msg ? `${id}-err` : undefined,
              } as const;

              return (
                <div key={f.name} className={cn(f.full && "sm:col-span-2")}>
                  <div className="relative">
                    {f.kind === "select" ? (
                      <Controller
                        name={f.name}
                        control={rhfControl}
                        render={({ field }) => {
                          const current = defaultValues?.[f.name];
                          const base = f.options ?? [];
                          const opts = current && !base.includes(current) ? [current, ...base] : base;
                          return (
                            <>
                              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                                <SelectTrigger
                                  id={id}
                                  aria-label={f.label}
                                  aria-invalid={msg ? true : undefined}
                                  aria-describedby={msg ? `${id}-err` : undefined}
                                  onBlur={field.onBlur}
                                  className={cn(
                                    control,
                                    "w-full items-end justify-between pb-2 data-[size=default]:h-14",
                                  )}
                                >
                                  <SelectValue placeholder=" " />
                                </SelectTrigger>
                                <SelectContent className="rounded-2xl border-border bg-popover/95 backdrop-blur-xl">
                                  {opts.map((o) => (
                                    <SelectItem key={o} value={o}>
                                      {o}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <span
                                aria-hidden
                                className={cn(
                                  "pointer-events-none absolute left-4 origin-left text-muted-foreground transition-all duration-200",
                                  field.value ? "top-2 text-[11px]" : "top-[1.1rem] text-sm",
                                )}
                              >
                                {f.label}
                              </span>
                            </>
                          );
                        }}
                      />
                    ) : f.kind === "textarea" ? (
                      <>
                        <Textarea
                          {...common}
                          {...register(f.name)}
                          className={cn(control, "h-auto min-h-32 resize-none pb-3 pt-7")}
                        />
                        <label htmlFor={id} className={floatLabel}>
                          {f.label}
                        </label>
                      </>
                    ) : (
                      <>
                        <Input
                          {...common}
                          type={f.kind ?? "text"}
                          autoComplete={f.autoComplete}
                          inputMode={f.kind === "tel" ? "tel" : undefined}
                          {...register(f.name)}
                          className={control}
                        />
                        <label htmlFor={id} className={floatLabel}>
                          {f.label}
                        </label>
                      </>
                    )}
                  </div>
                  <FieldError id={`${id}-err`} message={msg} />
                </div>
              );
            })}

            {cfg.resume && (
              <div className="sm:col-span-2">
                <input
                  ref={fileRef}
                  id={`${uid}-resume`}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="sr-only"
                  onChange={onFile}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  aria-describedby={resumeError ? `${uid}-resume-err` : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-2xl border border-dashed bg-white/[0.03] px-4 py-4 text-left transition-colors hover:border-brand-cyan/60 hover:bg-white/[0.06]",
                    resumeError ? "border-destructive/70" : "border-border",
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5 text-brand-cyan">
                    {resume ? <FileText className="size-5" /> : <Upload className="size-5" />}
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="block truncate font-medium">
                      {resume ? resume.name : "Upload your resume"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {resume ? `${(resume.size / 1024).toFixed(0)} KB · click to replace` : "PDF only, max 2 MB"}
                    </span>
                  </span>
                </button>
                <FieldError id={`${uid}-resume-err`} message={resumeError ?? undefined} />
              </div>
            )}

            <div className="sm:col-span-2">
              <Button type="submit" variant="gradient" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    {submitLabel ?? cfg.submit} <Send />
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}