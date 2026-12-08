/**
 * Image registry. No photography has been supplied yet, so every slot renders a
 * branded placeholder. To add a photo, drop it in /public/images and set `src`
 * (e.g. src: "/images/hero-property.jpg").
 */
export type ImageSlotId =
  | "hero-property"
  | "owners-interior"
  | "services-band"
  | "approach-arch"
  | "owners-hero"
  | "type-apartment"
  | "type-house"
  | "type-serviced"
  | "type-portfolio"
  | "contact-office"
  | "ceo-portrait";

export type ImageEntry = { src?: string; alt: string; placeholder: string };

export const images: Record<ImageSlotId, ImageEntry> = {
  "hero-property": { alt: "A short-term rental managed by Dawn Hospitality", placeholder: "Hero photo of a managed property" },
  "owners-interior": { alt: "A styled interior of a managed rental", placeholder: "Interior photo" },
  "services-band": { alt: "A turnover in progress in a styled living room", placeholder: "Wide photo — a turnover, a styled living room or a check-in" },
  "approach-arch": { alt: "The Dawn Hospitality team preparing a property", placeholder: "Photo of the team at work or a prepared property" },
  "owners-hero": { alt: "A home managed by Dawn Hospitality", placeholder: "Photo of a managed home" },
  "type-apartment": { alt: "An apartment", placeholder: "Apartment photo" },
  "type-house": { alt: "A house or villa", placeholder: "House or villa photo" },
  "type-serviced": { alt: "A serviced unit", placeholder: "Serviced unit photo" },
  "type-portfolio": { alt: "A portfolio of properties", placeholder: "Portfolio photo" },
  "ceo-portrait": { alt: "The Chief Executive Officer of Dawn Hospitality", placeholder: "Portrait of the CEO" },
  "contact-office": { alt: "AAA Complex, Bukoto–Kisaasi Road, Kampala", placeholder: "Map or photo of AAA Complex" },
};
