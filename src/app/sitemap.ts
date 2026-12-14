import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const pages = [
  { path: "", priority: 1 },
  { path: "/courses", priority: 0.9 },
  { path: "/placements", priority: 0.9 },
  { path: "/internships", priority: 0.8 },
  { path: "/colleges", priority: 0.8 },
  { path: "/careers", priority: 0.6 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...pages.map((p) => ({
      url: `${base}${p.path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p.priority,
    })),
    ...courses.map((c) => ({
      url: `${base}/courses/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}