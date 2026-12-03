import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageSlot } from "@/components/ui/image-slot";
import { LogoMark } from "@/components/ui/logo-mark";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/sections/section-heading";
import { ownerPromises, propertyTypes, reportRows } from "@/lib/content";

export const metadata: Metadata = {
  title: "For owners",
  description:
    "A profitable investment, not a second job. Higher, steadier income, a well-kept property, returning guests and full monthly transparency.",
  alternates: { canonical: "/owners" },
};

export default function OwnersPage() {
  return (
    <>
      <section aria-labelledby="owners-title" className="bg-cream text-ink">
        <div className="shell grid grid-cols-fit-[420px] items-center gap-[clamp(48px,6vw,88px)] py-[clamp(56px,9vw,120px)]">
          <div className="flex flex-col gap-[26px] text-center sm:text-left">
            <Eyebrow tone="light">For property owners</Eyebrow>
            <h1 id="owners-title" className="m-0 font-serif text-[clamp(44px,6vw,84px)] leading-[1.02] font-normal text-balance">
              A profitable investment, not a <em className="text-bronze">second job</em>.
            </h1>
            <p className="m-0 max-w-[500px] self-center text-[clamp(15px,1.3vw,17px)] leading-[1.75] font-light text-body sm:self-start">
              You own the property. We run it as a well-managed short-term rental — and keep you informed every step of the
              way.
            </p>
            <ButtonLink href="/contact" variant="dark" className="mt-1.5 px-12 py-4">
              List your property
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/5] w-full max-w-[500px] justify-self-center">
            <div className="arch-soft absolute inset-0 overflow-hidden">
              <ImageSlot id="owners-hero" tone="light" priority sizes="(min-width: 1240px) 500px, (min-width: 900px) 45vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Our promises" className="bg-ink">
        <div className="shell flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,10vw,140px)]">
          <SectionHeading label="What you can expect" title="Four promises to every owner." className="max-w-[720px]" />
          <ol className="m-0 grid list-none grid-cols-fit-[440px] gap-px border border-gold/[0.22] bg-gold/[0.22] p-0">
            {ownerPromises.map((p) => (
              <li
                key={p.n}
                className="flex flex-col items-center gap-4 bg-ink p-[clamp(32px,4vw,52px)] text-center sm:items-start sm:text-left"
              >
                <span className="font-serif text-[44px] leading-none font-normal text-gold">{p.n}</span>
                <h3 className="m-0 font-serif text-[clamp(30px,3vw,40px)] leading-[1.08] font-normal">{p.title}</h3>
                <p className="m-0 max-w-[440px] text-[15px] leading-[1.75] font-light text-white/75">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Property types" className="bg-white text-ink">
        <div className="shell flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,10vw,140px)]">
          <div className="grid grid-cols-fit-[360px] items-end gap-x-16 gap-y-6 text-center sm:text-left">
            <SectionHeading tone="light" label="Who we work with" title="One unit or a whole portfolio." />
            <p className="m-0 max-w-[480px] justify-self-center text-base leading-[1.75] font-light text-body sm:justify-self-start">
              Whether it&rsquo;s your first rental or a growing collection, the same standard applies.
            </p>
          </div>
          <ul className="m-0 grid list-none grid-cols-fit-[250px] gap-[clamp(20px,2.5vw,28px)] p-0">
            {propertyTypes.map((t) => (
              <li key={t.slot} className="flex flex-col gap-[18px]">
                <div className="arch relative aspect-square w-full overflow-hidden bg-cream">
                  <ImageSlot id={t.slot} tone="light" sizes="(min-width: 1240px) 280px, (min-width: 600px) 45vw, 100vw" />
                </div>
                <div className="flex flex-col gap-1.5 text-center sm:text-left">
                  <h3 className="m-0 font-serif text-[28px] leading-[1.1] font-medium">{t.title}</h3>
                  <p className="m-0 text-sm leading-[1.65] font-light text-muted">{t.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Monthly report" className="relative overflow-hidden bg-ink">
        <div className="shell grid grid-cols-fit-[400px] items-center gap-[clamp(48px,6vw,88px)] py-[clamp(72px,10vw,140px)]">
          <div className="flex flex-col gap-[22px] text-center sm:text-left">
            <SectionHeading label="Full transparency" title="Your monthly report, in plain terms." className="gap-[22px]" />
            <p className="m-0 max-w-[460px] self-center text-base leading-[1.75] font-light text-white/75 sm:self-start">
              Every month you&rsquo;ll see exactly how your property performed and where every shilling went.
            </p>
          </div>
          <figure
            aria-label="Example owner report"
            className="m-0 flex flex-col gap-[22px] border-t-4 border-gold bg-cream p-[clamp(28px,3.5vw,44px)] text-ink"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <LogoMark height={28} />
                <span className="text-[11px] tracking-[0.28em] uppercase">Owner report</span>
              </div>
              <span className="text-xs text-[#6a5a40]">Monthly</span>
            </div>
            <dl className="m-0 flex flex-col border-t border-line-cream">
              {reportRows.map((r) => (
                <div
                  key={r.k}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] items-baseline gap-4 border-b border-line-cream py-4"
                >
                  <dt className="font-serif text-2xl leading-[1.1]">{r.k}</dt>
                  <dd className="m-0 text-[13px] leading-[1.6] text-muted">{r.v}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </section>

      <CtaBand title="Find out what your property could earn." cta="Get an assessment" />
    </>
  );
}
