export const site = {
  name: "Dawn Hospitality",
  url: process.env.URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://dawnhospitality.netlify.app",
  description:
    "Dawn Hospitality manages short-term rentals end to end in Kampala, Uganda — listings, guests, housekeeping, pricing and reporting — so owners earn more and guests remember the stay.",
  office: {
    line1: "AAA Complex, First Floor",
    line2: "Bukoto–Kisaasi Road, Kampala",
  },
  /** Home hero visual: a property photo in an arch, or the large logo mark. */
  heroVisual: "photo" as "photo" | "mark",
  year: 2026,
} as const;

export type NavId = "home" | "services" | "approach" | "owners" | "contact";

export const nav: { id: Exclude<NavId, "home">; label: string; href: string }[] = [
  { id: "services", label: "Services", href: "/services" },
  { id: "approach", label: "Approach", href: "/approach" },
  { id: "owners", label: "For owners", href: "/owners" },
  { id: "contact", label: "Contact", href: "/contact" },
];
