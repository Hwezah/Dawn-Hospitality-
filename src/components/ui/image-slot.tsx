import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { images, type ImageSlotId } from "@/lib/images";
import { cn } from "@/lib/cn";

/**
 * Fills its (positioned, sized) parent with the photo registered for `id`, or a
 * branded placeholder until photography is supplied.
 */
export function ImageSlot({
  id,
  tone = "dark",
  sizes = "(min-width: 1240px) 600px, 100vw",
  priority,
  className,
}: {
  id: ImageSlotId;
  tone?: "dark" | "light";
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const entry = images[id];

  if (entry.src) {
    return (
      <Image
        src={entry.src}
        alt={entry.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={entry.alt}
      className={cn(
        "absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center",
        tone === "dark"
          ? "bg-[radial-gradient(ellipse_at_50%_100%,rgba(223,179,111,0.14),transparent_65%),linear-gradient(180deg,#0b1d0f,#061308)] text-white/45"
          : "bg-[radial-gradient(ellipse_at_50%_100%,rgba(205,159,95,0.22),transparent_65%),linear-gradient(180deg,#efe6d6,#e7dcc8)] text-bronze/70",
        className,
      )}
    >
      <ImageIcon aria-hidden strokeWidth={1.25} className="size-7 opacity-70" />
      <span className="max-w-[80%] text-xs tracking-wide">{entry.placeholder}</span>
    </div>
  );
}
