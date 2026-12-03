import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";

/** Gold call-to-action band at the bottom of each page. */
export function CtaBand({ title, cta, href = "/contact" }: { title: ReactNode; cta: string; href?: string }) {
  return (
    <section aria-label="Get in touch" className="bg-gold text-ink">
      <div className="shell flex flex-col flex-wrap items-center justify-between gap-x-12 gap-y-7 py-[clamp(56px,7vw,96px)] text-center sm:flex-row sm:text-left">
        <h2 className="m-0 max-w-[680px] font-serif text-[clamp(32px,3.8vw,52px)] leading-[1.08] font-normal text-balance">{title}</h2>
        <ButtonLink href={href} variant="dark" layout="none" className="w-[90%] px-[52px] py-[17px] sm:w-auto">
          {cta}
        </ButtonLink>
      </div>
    </section>
  );
}
