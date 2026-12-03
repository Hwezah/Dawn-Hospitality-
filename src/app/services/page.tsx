import type { Metadata } from "next";
import { ArchOutline } from "@/components/ui/arch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageSlot } from "@/components/ui/image-slot";
import { CtaBand } from "@/components/sections/cta-band";
import { platforms, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Eight services, one accountable team: property management, listings, guest communication, housekeeping, quality control, pricing, marketing and reporting.",
  alternates: { canonical: "/services" },
};

type Service = (typeof services)[number];

function ServiceRow({ s }: { s: Service }) {
  return (
    <article
      id={s.id}
      className="grid grid-cols-fit-[320px] gap-x-[clamp(32px,6vw,96px)] gap-y-5 border-b border-line py-[clamp(36px,4.5vw,56px)]"
    >
      <div className="flex flex-col gap-3">
        <span className="font-serif text-[clamp(64px,7vw,92px)] leading-none font-normal text-gold-deep">{s.n}</span>
        <h2 className="m-0 font-serif text-[clamp(28px,3vw,38px)] leading-[1.1] font-medium">{s.title}</h2>
      </div>
      <div className="flex flex-col gap-5 pt-[clamp(0px,1vw,12px)]">
        <p className="m-0 text-base leading-[1.75] font-light text-pretty text-body">{s.body}</p>
        <ul aria-label="Includes" className="m-0 flex list-none flex-wrap gap-2 p-0">
          {s.inc.map((i) => (
            <li key={i} className="rounded-[2px] border border-line bg-tag px-3.5 py-2 text-[13px] whitespace-nowrap text-ink">
              {i}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section aria-labelledby="services-title" className="relative overflow-hidden border-b border-gold/[0.18]">
        <ArchOutline
          className="bottom-[-1px] left-1/2 -translate-x-1/2 border-gold/[0.14]"
          style={{ width: "min(1100px,140vw)", height: "min(550px,70vw)" }}
        />
        <div className="shell relative grid grid-cols-fit-[420px] items-end gap-[clamp(48px,6vw,96px)] pt-[clamp(64px,10vw,140px)] pb-[clamp(56px,8vw,110px)]">
          <div className="flex flex-col gap-[26px] text-center sm:text-left">
            <Eyebrow>Services</Eyebrow>
            <h1 id="services-title" className="m-0 font-serif text-[clamp(44px,6vw,84px)] leading-[1.02] font-normal text-balance">
              Everything a rental needs, <em className="text-gold">handled</em>.
            </h1>
            <p className="m-0 max-w-[500px] self-center text-[clamp(15px,1.3vw,17px)] leading-[1.75] font-light text-white/[0.78] sm:self-start">
              Eight services, one accountable team — from the first listing photo to the monthly owner report.
            </p>
          </div>
          <nav aria-label="Service index" className="grid grid-cols-fit-[200px] border-t border-gold/30">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-baseline gap-3.5 border-b border-white/10 py-3.5 pr-3 text-sm text-white/85 transition-colors hover:text-gold"
              >
                <span className="font-serif text-[26px] leading-none text-gold">{s.n}</span>
                <span>{s.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section aria-label="Service list" className="bg-white text-ink">
        <div className="shell pt-[clamp(40px,6vw,80px)] pb-[clamp(72px,10vw,130px)]">
          {services.slice(0, 4).map((s) => (
            <ServiceRow key={s.id} s={s} />
          ))}
          <div className="relative my-[clamp(36px,5vw,64px)] aspect-[21/9] min-h-[220px] w-full overflow-hidden">
            <ImageSlot id="services-band" tone="light" sizes="(min-width: 1240px) 1144px, 100vw" />
          </div>
          {services.slice(4).map((s) => (
            <ServiceRow key={s.id} s={s} />
          ))}
        </div>
      </section>

      <section aria-label="Platforms" className="bg-ink">
        <div className="shell flex flex-col items-center gap-[clamp(40px,5vw,64px)] py-[clamp(72px,10vw,140px)] text-center">
          <Eyebrow>Where your property is listed</Eyebrow>
          <ul className="m-0 grid w-full list-none grid-cols-fit-[240px] border-y border-gold/30 p-0">
            {platforms.map((p) => (
              <li key={p} className="px-4 py-[clamp(32px,4vw,52px)] font-serif text-[clamp(36px,4vw,54px)] leading-none">
                {p}
              </li>
            ))}
          </ul>
          <p className="m-0 max-w-[560px] text-base leading-[1.75] font-light text-white/75">
            Listed, priced and managed across all three platforms from one calendar — so your property reaches more guests
            without double bookings.
          </p>
        </div>
      </section>

      <CtaBand title="Hand it over. We'll take it from here." cta="Get an assessment" />
    </>
  );
}
