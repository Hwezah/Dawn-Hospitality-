export const site = {
  name: "Dawn Hospitality",
  url: process.env.URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://dawnhospitality.netlify.app",
  description:
    "Dawn Hospitality helps property owners in Uganda maximise the value and performance of their properties through professional short-term rental management and guest experience excellence.",
  office: {
    line1: "AAA Complex, First Floor",
    line2: "Bukoto–Kisaasi Road, Kampala",
  },
  /** Home hero visual: a property photo in an arch, or the large logo mark. */
  heroVisual: "photo" as "photo" | "mark",
  year: 2026,
} as const;

export type NavId = "home" | "services" | "approach" | "owners" | "about" | "contact";

export const nav: { id: Exclude<NavId, "home">; label: string; href: string }[] = [
  { id: "services", label: "Services", href: "/services" },
  { id: "approach", label: "Approach", href: "/approach" },
  { id: "owners", label: "For owners", href: "/owners" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];
