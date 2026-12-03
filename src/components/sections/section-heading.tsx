import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

/** Label + serif H2 block, centred on mobile portrait. */
export function SectionHeading({
  label,
  title,
  tone = "dark",
  className,
}: {
  label: ReactNode;
  title: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-[18px] text-center sm:text-left", className)}>
      <Eyebrow tone={tone}>{label}</Eyebrow>
      <h2 className="m-0 font-serif text-[clamp(36px,4.4vw,58px)] leading-[1.05] font-normal text-balance">{title}</h2>
    </div>
  );
}
