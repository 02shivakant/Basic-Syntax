import type { Course } from "@/data/courses";
import { site, socials } from "@/data/site";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const real = (v: string) => (v.includes("[") ? undefined : v);

type JsonLdData = Record<string, unknown>;

export function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationJsonLd(): JsonLdData {
  const address = real(site.address);
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    description: site.description,
    url: siteUrl,
    slogan: site.tagline,
    telephone: real(site.phone),
    email: real(site.email),
    address: address ? { "@type": "PostalAddress", streetAddress: address } : undefined,
    sameAs: socials.map((s) => s.href).filter((h) => !h.includes("[")),
  };
}

const modes = { Online: "online", Offline: "onsite", Hybrid: "blended" } as const;

/** Use on a course page: <JsonLd data={courseJsonLd(course)} />. Deliberately omits ratings (sample data). */
export function courseJsonLd(course: Course): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.summary,
    url: `${siteUrl}/courses/${course.slug}`,
    educationalLevel: course.level,
    provider: { "@type": "EducationalOrganization", name: site.name, url: siteUrl },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: modes[course.mode] },
  };
}