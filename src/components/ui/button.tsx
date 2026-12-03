import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "gold" | "outline" | "outline-ink" | "dark";

const variants: Record<ButtonVariant, string> = {
  gold: "bg-gold text-ink font-medium hover:bg-gold-deep",
  outline: "border border-gold/50 text-white hover:border-gold hover:text-gold",
  "outline-ink": "border border-ink text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white font-medium hover:bg-card hover:text-gold",
};

/**
 * Layout on mobile portrait (< 600px):
 *  - single: 90% wide, centred; auto + left-aligned from 600px
 *  - pair:   flex: 1 1 auto inside a <ButtonPair>
 *  - none:   no layout rules
 */
export type ButtonLayout = "single" | "pair" | "none";

const layouts: Record<ButtonLayout, string> = {
  single: "w-[90%] self-center sm:w-auto sm:self-start",
  pair: "flex-[1_1_auto] sm:flex-none",
  none: "",
};

export function buttonClasses(variant: ButtonVariant, layout: ButtonLayout = "single", className?: string) {
  return cn(
    "inline-block box-border whitespace-nowrap rounded-[2px] text-center text-sm leading-[1.5] transition-colors duration-200",
    variants[variant],
    layouts[layout],
    className,
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  layout?: ButtonLayout;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "gold", layout = "single", className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, layout, className)} {...props}>
      {children}
    </Link>
  );
}

/** A pair of buttons: 90% wide and space-between on mobile; buttons wrap to full width. */
export function ButtonPair({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex w-[90%] flex-wrap justify-between gap-3.5 self-center sm:w-auto sm:justify-start sm:self-start", className)}>
      {children}
    </div>
  );
}
