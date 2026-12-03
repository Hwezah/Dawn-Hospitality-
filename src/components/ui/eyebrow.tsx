import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Section label. Gold on dark backgrounds, bronze (#8a6530) on light ones for contrast. */
export function Eyebrow({ children, tone = "dark", className }: { children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return <p className={cn("eyebrow m-0", tone === "dark" ? "text-gold" : "text-bronze", className)}>{children}</p>;
}
