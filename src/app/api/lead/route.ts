import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { site } from "@/data/site";
import { fieldErrorsFrom, leadSchema, validateResume, type LeadInput, type LeadType } from "@/lib/validations";

export const runtime = "nodejs";

type ApiResult = { ok: boolean; message?: string; fieldErrors?: Record<string, string> };
const json = (body: ApiResult, status = 200) => NextResponse.json(body, { status });

const LABELS: Record<LeadType, string> = {
  counselling: "Free counselling request",
  contact: "Contact enquiry",
  internship: "Internship application",
  college: "College partnership enquiry",
  job: "Job application",
  newsletter: "Newsletter signup",
};

/* Simple per-instance rate limit: 6 requests / 10 min / IP */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;
const hits = new Map<string, number[]>();

function isLimited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 500) {
    for (const [k, v] of hits) if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const humanize = (key: string) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

async function readBody(req: NextRequest): Promise<{ data: Record<string, unknown>; resume: File | null } | null> {
  const contentType = req.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const data: Record<string, unknown> = {};
      let resume: File | null = null;
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") data[key] = value;
        else if (key === "resume") resume = value;
      }
      return { data, resume };
    }
    const data: unknown = await req.json();
    if (data && typeof data === "object" && !Array.isArray(data)) {
      return { data: data as Record<string, unknown>, resume: null };
    }
    return null;
  } catch {
    return null;
  }
}

function buildEmail(lead: LeadInput) {
  const rows = Object.entries(lead)
    .filter(([k, v]) => k !== "type" && k !== "website" && typeof v === "string" && v.trim() !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 14px;color:#64748b;font-size:13px;white-space:nowrap;vertical-align:top">${esc(humanize(k))}</td><td style="padding:8px 14px;font-size:14px;color:#0f172a">${esc(String(v)).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");

  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:auto">
<h2 style="margin:0 0 4px;color:#0f172a">${esc(LABELS[lead.type])}</h2>
<p style="margin:0 0 16px;color:#64748b;font-size:12px">${esc(site.name)} website · ${esc(when)} IST</p>
<table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:8px">${rows}</table></div>`;
}

export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > 3 * 1024 * 1024) {
    return json({ ok: false, message: "Your submission is too large." }, 413);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isLimited(ip)) {
    return json({ ok: false, message: "Too many requests. Please try again in a few minutes." }, 429);
  }

  const body = await readBody(req);
  if (!body) return json({ ok: false, message: "Invalid request." }, 400);

  // Honeypot: pretend success so bots learn nothing
  if (typeof body.data.website === "string" && body.data.website.trim() !== "") return json({ ok: true });

  const parsed = leadSchema.safeParse(body.data);
  if (!parsed.success) {
    return json(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) },
      400,
    );
  }
  const lead = parsed.data;

  let attachment: { filename: string; content: Buffer } | undefined;
  if (lead.type === "job") {
    const err = validateResume(body.resume);
    if (err || !body.resume) {
      return json({ ok: false, message: err ?? "Resume missing.", fieldErrors: { resume: err ?? "Resume missing." } }, 400);
    }
    const buf = Buffer.from(await body.resume.arrayBuffer());
    if (buf.subarray(0, 4).toString("latin1") !== "%PDF") {
      return json({ ok: false, message: "Invalid PDF.", fieldErrors: { resume: "That file isn't a valid PDF." } }, 400);
    }
    const safe = body.resume.name.replace(/[^\w.\- ]+/g, "_").slice(0, 80) || "resume.pdf";
    attachment = { filename: safe, content: buf };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[lead] email not configured, logging instead:", lead, attachment ? `(+ ${attachment.filename})` : "");
      return json({ ok: true });
    }
    console.error("[lead] RESEND_API_KEY or LEAD_TO_EMAIL is missing");
    return json({ ok: false, message: "We couldn't process this right now. Please call or WhatsApp us." }, 503);
  }

  const who = "name" in lead ? lead.name : "collegeName" in lead ? lead.collegeName : lead.email;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.LEAD_FROM_EMAIL ?? `${site.name} <onboarding@resend.dev>`,
      to: to.split(",").map((s) => s.trim()),
      replyTo: "email" in lead ? lead.email : undefined,
      subject: `[${site.name}] ${LABELS[lead.type]} — ${who}`,
      html: buildEmail(lead),
      attachments: attachment ? [attachment] : undefined,
    });
    if (error) throw new Error(error.message);
    return json({ ok: true });
  } catch (e) {
    console.error("[lead] send failed:", e);
    return json({ ok: false, message: "We couldn't send your details. Please try again or WhatsApp us." }, 502);
  }
}