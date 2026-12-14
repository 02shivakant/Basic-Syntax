import { z } from "zod";

export const MAX_RESUME_BYTES = 2 * 1024 * 1024;

/* ───────── Select options (shared by forms and pages) ───────── */
export const interestOptions = [
  "Web Development",
  "Data Structures & Algorithms",
  "Python & Programming",
  "Data & AI",
  "DevOps & Cloud",
  "Aptitude & Soft Skills",
  "Internship",
  "Placement Guidance",
  "College Training",
] as const;
export const subjectOptions = [
  "Course enquiry",
  "Internship",
  "Placement guidance",
  "College training / campus visit",
  "Careers",
  "Partnership",
  "Something else",
] as const;
export const yearOptions = ["1st year", "2nd year", "3rd year", "4th year", "Graduated"] as const;
export const trackOptions = [
  "Web Development",
  "Software Engineering / DSA",
  "Data & AI",
  "DevOps & Cloud",
  "Digital Marketing",
] as const;
export const durationOptions = ["1 month", "2 months", "3 months", "6 months"] as const;
export const strengthOptions = ["Under 100", "100–500", "500–1,000", "1,000+"] as const;
export const programOptions = [
  "Semester Training",
  "Bootcamp",
  "Faculty Development",
  "Workshop",
  "Placement Drive",
  "Not sure yet",
] as const;

/* ───────── Field rules ───────── */
const PHONE_RE = /^(?:\+?91|0)?[6-9]\d{9}$/;

const honeypot = z.string().optional();
const name = z.string().trim().min(2, "Please enter your full name").max(80, "That name is too long");
const email = z.string().trim().email("Enter a valid email address").max(120, "Email is too long");
const phone = z
  .string()
  .trim()
  .refine((v) => PHONE_RE.test(v.replace(/[\s-]/g, "")), "Enter a valid 10-digit mobile number");
const choice = z.string().trim().min(1, "Please choose an option").max(120, "That's too long");
const short = (msg: string) => z.string().trim().min(2, msg).max(120, "That's too long");
const longText = (max = 1000) => z.string().trim().max(max, `Please keep it under ${max} characters`);
const message = z
  .string()
  .trim()
  .min(10, "Tell us a little more (at least 10 characters)")
  .max(1000, "Please keep it under 1000 characters");
const link = z
  .string()
  .trim()
  .max(300, "Link is too long")
  .refine((v) => v === "" || /^https?:\/\/\S+\.\S+/i.test(v), "Enter a valid link starting with http(s)://")
  .optional();

/* ───────── One schema per lead type ───────── */
const counselling = z.object({
  type: z.literal("counselling"),
  website: honeypot,
  name,
  phone,
  interest: choice,
});

const contact = z.object({
  type: z.literal("contact"),
  website: honeypot,
  name,
  email,
  phone,
  subject: choice,
  message,
});

const internship = z.object({
  type: z.literal("internship"),
  website: honeypot,
  name,
  email,
  phone,
  college: short("Please enter your college name"),
  year: choice,
  track: choice,
  duration: choice,
  resumeLink: link,
});

const college = z.object({
  type: z.literal("college"),
  website: honeypot,
  collegeName: short("Please enter the college name"),
  contactPerson: short("Please enter the contact person's name"),
  phone,
  email,
  strength: choice,
  program: choice,
  message: longText().optional(),
});

const job = z.object({
  type: z.literal("job"),
  website: honeypot,
  name,
  email,
  phone,
  role: short("Please enter the role you're applying for"),
  message: longText(1500).optional(),
});

const newsletter = z.object({
  type: z.literal("newsletter"),
  website: honeypot,
  email,
});

export const leadSchema = z.discriminatedUnion("type", [counselling, contact, internship, college, job, newsletter]);

export type LeadInput = z.infer<typeof leadSchema>;
export type LeadType = LeadInput["type"];

export const leadSchemas = { counselling, contact, internship, college, job, newsletter } satisfies Record<
  LeadType,
  z.ZodType
>;

/* ───────── Helpers ───────── */
export function fieldErrorsFrom(error: {
  issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey>; message: string }>;
}): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}

export function validateResume(file: File | null | undefined): string | null {
  if (!file || file.size === 0) return "Please attach your resume (PDF, max 2 MB)";
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) return "Your resume must be a PDF file";
  if (file.size > MAX_RESUME_BYTES) return "Your resume must be under 2 MB";
  return null;
}