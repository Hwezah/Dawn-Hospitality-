"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMenu } from "@/context/menu-context";
import { nav, site, type NavId } from "@/lib/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "@/components/ui/logo-mark";
import { buttonClasses } from "@/components/ui/button";

export function activeFromPath(pathname: string): NavId {
  const seg = pathname.split("/")[1];
  return (nav.find((n) => n.id === seg)?.id ?? "home") as NavId;
}

export function SiteHeader() {
  const pathname = usePathname();
  const active = activeFromPath(pathname);
  const { open, toggle } = useMenu();

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-gold/[0.18] bg-ink/[0.92] backdrop-blur-[10px]">
        <div className="shell flex items-center justify-between gap-6 py-4">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${site.name} — home`}>
            <LogoMark height={34} priority className="block shrink-0" />
            <span className="whitespace-nowrap nav:hidden wide:inline text-[clamp(12px,3.4vw,15px)] font-normal tracking-[clamp(2px,0.9vw,6px)] text-white">
              DAWN HOSPITALITY
            </span>
          </Link>

          <nav aria-label="Main" className="flex shrink-0 items-center justify-end gap-[clamp(16px,2.5vw,36px)]">
            <div className="hidden gap-[clamp(16px,2.5vw,36px)] text-[13px] tracking-[0.04em] nav:flex">
              {nav.map((l) => (
                <Link
                  key={l.id}
                  href={l.href}
                  aria-current={l.id === active ? "page" : undefined}
                  className={cn(
                    "border-b pb-1 transition-colors hover:text-gold",
                    l.id === active ? "border-gold text-gold" : "border-transparent text-white/80",
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="hidden nav:block">
              <Link href="/contact" className={buttonClasses("gold", "none", "px-[34px] py-[11px] text-[13px]")}>
                List your property
              </Link>
            </div>

            <button
              type="button"
              onClick={toggle}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative h-11 w-12 shrink-0 cursor-pointer border-0 bg-transparent p-0 nav:hidden"
            >
              <span
                className={cn(
                  "absolute left-2 h-px w-8 bg-white transition-[transform,opacity,top] duration-300 ease-out",
                  open ? "top-[21px] rotate-45" : "top-[13px]",
                )}
              />
              <span
                className={cn(
                  "absolute top-[21px] left-2 h-px w-8 bg-white transition-opacity duration-200",
                  open ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={cn(
                  "absolute left-2 h-px w-8 bg-white transition-[transform,opacity,top] duration-300 ease-out",
                  open ? "top-[21px] -rotate-45" : "top-[29px]",
                )}
              />
            </button>
          </nav>
        </div>
      </header>

      <MobileMenu active={active} />
    </>
  );
}

function MobileMenu({ active }: { active: NavId }) {
  const { open, close } = useMenu();
  const items = [{ id: "home" as NavId, label: "Home", href: "/" }, ...nav];

  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="fixed inset-0 z-20 box-border flex flex-col gap-9 overflow-y-auto overscroll-contain bg-ink px-[clamp(20px,6vw,48px)] pt-[107px] pb-10 nav:hidden"
    >
      <nav aria-label="Mobile" className="flex flex-col">
        {items.map((l) => (
          <Link
            key={l.id}
            href={l.href}
            onClick={close}
            aria-current={l.id === active ? "page" : undefined}
            className={cn(
              "border-b border-white/10 py-4 text-center font-serif text-[34px] leading-[1.2] sm:text-left",
              l.id === active ? "text-gold" : "text-white",
            )}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <Link href="/contact" onClick={close} className={buttonClasses("gold", "none", "w-[90%] self-center px-6 py-[17px]")}>
        List your property
      </Link>
      <address className="text-center text-[13px] leading-[1.7] text-white/60 not-italic sm:text-left">
        {site.office.line1}
        <br />
        {site.office.line2}
      </address>
    </div>
  );
}
