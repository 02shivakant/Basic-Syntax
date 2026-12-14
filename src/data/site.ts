export type NavLink = { label: string; href: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export type Social = {
  label: string;
  href: string;
  icon: "linkedin" | "instagram" | "youtube" | "x";
};

export const site = {
  name: "Basic Syntax",
  tagline: "Write Your Future, One Line at a Time.",
  description:
    "Basic Syntax runs college training and placement programs, internships, job-ready courses and placement guidance that turn students into confident, hired professionals.",
  phone: "+91-9936458296",
  email: "basicsyntax2@gmail.com",
  address: "Delta1, Noida, U.P, 201310",
  hours: "[Mon–Sat, 10:00 AM – 7:00 PM]",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+91-9936458296",
} as const;

export const socials: Social[] = [
  { label: "LinkedIn", href: "https://linkedin.com/company/[your-handle]", icon: "linkedin" },
  { label: "Instagram", href: "https://instagram.com/[your-handle]", icon: "instagram" },
  { label: "YouTube", href: "https://youtube.com/@[your-handle]", icon: "youtube" },
  { label: "X", href: "https://x.com/[your-handle]", icon: "x" },
];

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Placements", href: "/placements" },
  { label: "Internships", href: "/internships" },
  { label: "For Colleges", href: "/colleges" },
  {
    label: "More",
    children: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const ctaLink: NavLink = {
  label: "Book Free Demo",
  href: "/contact?course=Free%20Demo%20Session",
};

export function whatsappLink(message = "Hi Basic Syntax! I'd like to know more."): string {
  const digits = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}