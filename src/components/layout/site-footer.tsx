import Link from "next/link";
import { nav, site } from "@/lib/site";
import { LogoMark } from "@/components/ui/logo-mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/[0.18] bg-ink">
      <div className="shell flex flex-col gap-11 pt-[clamp(48px,6vw,72px)] pb-8">
        <div className="grid grid-cols-fit-[220px] gap-9 text-center sm:text-left">
          <div className="flex flex-col items-center gap-[18px] sm:items-start">
            <LogoMark height={44} alt={site.name} />
            <span className="text-sm tracking-[0.36em] text-white">DAWN HOSPITALITY</span>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-center gap-3 sm:items-start">
            <span className="kicker text-gold">Explore</span>
            {nav.map((l) => (
              <Link key={l.id} href={l.href} className="text-sm text-white/80 transition-colors hover:text-gold">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <span className="kicker text-gold">Office</span>
            <address className="text-sm leading-[1.7] text-white/80 not-italic">
              {site.office.line1}
              <br />
              {site.office.line2}
            </address>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/55 sm:flex-row sm:text-left">
          <span>© {site.year} Dawn Hospitality</span>
          <span>Short-term rental management · Uganda &amp; East Africa</span>
        </div>
      </div>
    </footer>
  );
}
