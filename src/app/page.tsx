import Link from "next/link";
import { ButtonLink, ButtonPair } from "@/components/ui/button";
import { ArchBadge, ArchBullet, ArchOutline } from "@/components/ui/arch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageSlot } from "@/components/ui/image-slot";
import { LogoMark } from "@/components/ui/logo-mark";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/sections/section-heading";
import { featuredServices, homePromises, platforms, stepsShort } from "@/lib/content";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* 1 · Hero */}
      <section aria-labelledby="home-title" className="relative overflow-hidden">
        <div className="shell grid grid-cols-fit-[420px] items-center gap-[clamp(48px,6vw,88px)] pt-[clamp(56px,9vw,120px)] pb-[clamp(64px,9vw,120px)]">
          <div className="flex flex-col gap-7 text-center sm:text-left">
            <Eyebrow>Short-term rental management · Kampala</Eyebrow>
            <h1
              id="home-title"
              className="m-0 font-serif text-[clamp(46px,6.4vw,88px)] leading-[1.02] font-normal tracking-[-0.01em] text-balance"
            >
              Your property, <em className="text-gold">professionally</em> hosted.
            </h1>
            <p className="m-0 max-w-[520px] self-center text-[clamp(15px,1.3vw,17px)] leading-[1.75] font-light text-pretty text-white/[0.78] sm:self-start">
              We help property owners maximise the value and performance of their properties — managing listings, guests,
              housekeeping, pricing and reporting end to end, with guest experiences people remember.
            </p>
            <ButtonPair className="pt-1.5">
              <ButtonLink href="/contact" variant="gold" layout="pair" className="px-12 py-4">
                <span className="sm:hidden">Get an assessment</span>
                <span className="hidden sm:inline">Request a property assessment</span>
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" layout="pair" className="px-[46px] py-[15px]">
                Explore services
              </ButtonLink>
            </ButtonPair>
          </div>

          {site.heroVisual === "photo" ? (
            <div className="relative aspect-[4/5] w-full max-w-[520px] justify-self-center">
              <div className="arch-soft absolute inset-0 overflow-hidden border border-gold/35">
                <ImageSlot id="hero-property" priority sizes="(min-width: 1240px) 520px, (min-width: 900px) 45vw, 100vw" />
              </div>
              <LogoMark
                height={90}
                fluid
                className="absolute -bottom-5 -left-4 h-auto w-[clamp(72px,14vw,110px)] drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-7 justify-self-center">
              <LogoMark height={312} alt="Dawn Hospitality mark" priority fluid className="h-auto w-[min(100%,380px)]" />
              <span className="text-[clamp(12px,1.3vw,16px)] font-light tracking-[0.62em] text-white">DAWN HOSPITALITY</span>
            </div>
          )}
        </div>
      </section>

      {/* 2 · Platforms strip */}
      <section aria-label="Booking platforms" className="border-y border-gold/[0.18]">
        <div className="shell flex flex-col flex-wrap items-center justify-between gap-x-10 gap-y-[18px] py-7 sm:flex-row">
          <span className="kicker text-white/60">Listed &amp; managed on</span>
          <div className="flex flex-wrap justify-center gap-[clamp(18px,4vw,56px)] font-serif text-[clamp(22px,2.4vw,30px)] text-white">
            {platforms.map((p, i) => (
              <span key={p} className="contents">
                {i > 0 && (
                  <span aria-hidden className="text-gold-deep">
                    ·
                  </span>
                )}
                <span>{p}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · What we do */}
      <section aria-label="What we do" className="bg-white text-ink">
        <div className="shell flex flex-col gap-[clamp(48px,6vw,80px)] py-[clamp(72px,10vw,140px)]">
          <p className="m-0 max-w-[1000px] text-center font-serif text-[clamp(30px,3.8vw,52px)] leading-[1.15] font-normal text-balance sm:text-left">
            We turn properties into profitable, well-managed short-term rental investments — and stays guests{" "}
            <em className="text-bronze">remember</em>.
          </p>
          <div className="grid grid-cols-fit-[250px] border-t border-ink">
            {featuredServices.map((s) => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className="group flex flex-col gap-3.5 border-b border-line pt-8 pr-7 pb-10 text-ink transition-colors hover:text-bronze"
              >
                <span className="font-serif text-[44px] leading-none font-normal text-bronze">{s.n}</span>
                <span className="text-lg leading-[1.35] font-medium">{s.title}</span>
                <span className="text-sm leading-[1.7] font-light text-muted">{s.body}</span>
              </Link>
            ))}
          </div>
          <ButtonLink href="/services" variant="outline-ink" className="px-[46px] py-[15px]">
            All eight services
          </ButtonLink>
        </div>
      </section>

      {/* 4 · Approach teaser */}
      <section aria-label="How we work" className="relative overflow-hidden bg-ink">
        <ArchOutline className="-right-[120px] -bottom-px h-[310px] w-[620px] border-gold/[0.16]" />
        <div className="shell relative flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,10vw,140px)]">
          <div className="grid grid-cols-fit-[360px] items-end gap-x-16 gap-y-6 text-center sm:text-left">
            <SectionHeading label="How we work" title="From handover to first booking." />
            <p className="m-0 max-w-[480px] justify-self-center text-base leading-[1.75] font-light text-white/75 sm:justify-self-start">
              Four clear steps, then a steady rhythm of hosting, upkeep and reporting.
            </p>
          </div>
          <ol className="m-0 grid list-none grid-cols-fit-[220px] gap-[clamp(28px,3vw,40px)] p-0">
            {stepsShort.map((st) => (
              <li
                key={st.n}
                className="flex flex-col items-center gap-4 border-t border-gold/35 pt-6 text-center sm:items-start sm:text-left"
              >
                <ArchBadge>{st.n}</ArchBadge>
                <h3 className="m-0 font-serif text-[30px] leading-[1.1] font-medium">{st.title}</h3>
                <p className="m-0 text-sm leading-[1.7] font-light text-white/[0.72]">{st.body}</p>
              </li>
            ))}
          </ol>
          <ButtonLink href="/approach" variant="outline" className="px-[46px] py-[15px]">
            See our approach
          </ButtonLink>
        </div>
      </section>

      {/* 5 · Owners teaser */}
      <section aria-label="For property owners" className="bg-cream text-ink">
        <div className="shell grid grid-cols-fit-[400px] items-center gap-[clamp(48px,6vw,88px)] py-[clamp(72px,10vw,140px)]">
          <div className="relative aspect-[5/4] w-full overflow-hidden">
            <ImageSlot id="owners-interior" tone="light" />
          </div>
          <div className="flex flex-col gap-[26px]">
            <SectionHeading tone="light" label="For property owners" title="A profitable investment, not a second job." />
            <ul className="m-0 flex list-none flex-col border-t border-line-cream p-0">
              {homePromises.map((p) => (
                <li key={p.title} className="grid grid-cols-[28px_1fr] gap-3.5 border-b border-line-cream py-[18px]">
                  <ArchBullet className="mt-2" />
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-medium">{p.title}</span>
                    <span className="text-sm leading-[1.65] font-light text-muted">{p.body}</span>
                  </div>
                </li>
              ))}
            </ul>
            <ButtonLink href="/owners" variant="dark" className="px-12 py-4">
              Why owners choose us
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 6 · Mission */}
      <section aria-label="Our mission" className="bg-ink">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-[30px] px-[clamp(20px,4vw,48px)] py-[clamp(80px,11vw,150px)] text-center">
          <LogoMark height={52} fluid className="h-auto w-16" />
          <p className="m-0 font-serif text-[clamp(28px,3.4vw,44px)] leading-[1.25] font-normal text-balance">
            Building a stronger, more professional short-term rental industry in Uganda and across East Africa.
          </p>
          <ButtonLink href="/about" variant="outline" layout="none" className="w-[90%] px-[46px] py-[15px] sm:w-auto">
            About Dawn Hospitality
          </ButtonLink>
        </div>
      </section>

      {/* 7 · CTA */}
      <CtaBand title="Ready to see what your property could earn?" cta="Get in touch" />
    </>
  );
}
