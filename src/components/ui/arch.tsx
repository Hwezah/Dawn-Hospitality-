import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Half-circle number badge — the sun from the D mark. */
export function ArchBadge({
  children,
  size = "md",
  tone = "gold",
}: {
  children?: ReactNode;
  size?: "md" | "lg";
  tone?: "gold" | "deep";
}) {
  const dims =
    size === "lg"
      ? "h-[62px] w-[124px] text-[38px] pb-[2px]"
      : "h-[38px] w-[76px] text-[28px] pb-px";
  return (
    <div
      aria-hidden={children ? undefined : true}
      className={cn(
        "arch box-border flex shrink-0 items-end justify-center font-serif leading-none font-normal text-ink",
        tone === "gold" ? "bg-gold" : "bg-gold-deep",
        dims,
      )}
    >
      {children}
    </div>
  );
}

/** Small half-circle bullet used in lists. */
export function ArchBullet({ size = 18, className }: { size?: number; className?: string }) {
  const style: CSSProperties = { width: size, height: size / 2 };
  return <span aria-hidden className={cn("arch block bg-gold-deep", className)} style={style} />;
}

/** Large thin arch outline. Decorative; hidden below 900px. */
export function ArchOutline({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div
      aria-hidden
      className={cn("arch pointer-events-none absolute hidden border border-b-0 border-gold/15 deco:block", className)}
      style={style}
    />
  );
}
