import type { Metadata } from "next";
import { ArchBullet, ArchOutline } from "@/components/ui/arch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageSlot } from "@/components/ui/image-slot";
import { LogoMark } from "@/components/ui/logo-mark";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/sections/section-heading";
import { ceoMessage, goals, services, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Dawn Hospitality helps property owners maximise the value and performance of their properties through professional management and guest experience excellence. Read a message from our CEO.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="about-title" className="relative overflow-hidden">
        <ArchOutline className="-right-[160px] -bottom-px h-[320px] w-[640px] border-gold/[0.14]" />
        <div className="shell relative flex flex-col items-center gap-[26px] pt-[clamp(64px,10vw,140px)] pb-[clamp(64px,9vw,120px)] text-center">
          <div aria-hidden className="arch h-[60px] w-[120px] bg-gold" />
          <Eyebrow>About us</Eyebrow>
          <h1
            id="about-title"
            className="m-0 max-w-[980px] font-serif text-[clamp(44px,6.4vw,92px)] leading-[1.02] font-normal text-balance"
          >
            Hospitality that goes <em className="text-gold">beyond</em> expectations.
          </h1>
          <p className="m-0 max-w-[620px] text-[clamp(15px,1.3vw,17px)] leading-[1.75] font-light text-white/[0.78]">
            Dawn Hospitality is a short-term rental management company in Kampala. We help property owners maximise the
            value and performance of their properties through professional management and guest experience excellence.
          </p>
        </div>
      </section>

      {/* Who we are + goals */}
      <section aria-label="Who we are" className="bg-white text-ink">
        <div className="shell flex flex-col gap-[clamp(48px,6vw,80px)] py-[clamp(72px,10vw,140px)]">
          <div className="grid grid-cols-fit-[400px] items-start gap-x-[clamp(48px,6vw,96px)] gap-y-8">
            <SectionHeading tone="light" label="Who we are" title="End-to-end management, from the first listing to the monthly report." />
            <div className="flex flex-col gap-5 text-center sm:text-left">
              <p className="m-0 text-base leading-[1.8] font-light text-body">
                We take care of everything a short-term rental needs — on Airbnb, Booking.com and Vrbo — so owners enjoy the
                returns without the second job, and guests enjoy a stay worth coming back for.
              </p>
              <ul aria-label="Our services" className="m-0 flex list-none flex-wrap justify-center gap-2 p-0 sm:justify-start">
                {services.map((s) => (
                  <li key={s.id} className="rounded-[2px] border border-line bg-tag px-3.5 py-2 text-[13px] whitespace-nowrap">
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <Eyebrow tone="light" className="text-center sm:text-left">
              Our goal
            </Eyebrow>
            <ul className="m-0 grid list-none grid-cols-fit-[260px] gap-[clamp(28px,3vw,40px)] p-0">
              {goals.map((g) => (
                <li
                  key={g.title}
                  className="flex flex-col items-center gap-3.5 border-t border-ink pt-6 text-center sm:items-start sm:text-left"
                >
                  <ArchBullet size={28} />
                  <h3 className="m-0 font-serif text-[28px] leading-[1.1] font-medium">{g.title}</h3>
                  <p className="m-0 text-sm leading-[1.7] font-light text-muted">{g.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CEO message */}
      <section aria-labelledby="ceo-title" className="bg-cream text-ink">
        <div className="shell grid grid-cols-fit-[360px] items-start gap-[clamp(48px,6vw,96px)] py-[clamp(72px,10vw,140px)]">
          <div className="flex flex-col items-center gap-6 sm:items-start">
            <div className="arch-soft relative aspect-[4/5] w-full max-w-[420px] overflow-hidden">
              <ImageSlot id="ceo-portrait" tone="light" sizes="(min-width: 900px) 420px, 100vw" />
            </div>
          </div>
          <article className="flex flex-col gap-7">
            <div className="flex flex-col gap-[18px] text-center sm:text-left">
              <Eyebrow tone="light">A message from our CEO</Eyebrow>
              <h2 id="ceo-title" className="m-0 font-serif text-[clamp(32px,3.8vw,52px)] leading-[1.08] font-normal text-balance">
                &ldquo;Every guest deserves to feel valued, welcomed, respected and genuinely{" "}
                <em className="text-bronze">cared for</em>.&rdquo;
              </h2>
            </div>
            <div className="flex flex-col gap-5 border-t border-line-cream pt-7">
              {ceoMessage.map((para) => (
                <p key={para.slice(0, 24)} className="m-0 text-base leading-[1.85] font-light text-pretty text-body">
                  {para}
                </p>
              ))}
            </div>
            <footer className="flex items-center gap-4 border-t border-line-cream pt-6">
              <LogoMark height={34} />
              <div className="flex flex-col">
                <span className="font-serif text-2xl leading-tight">Chief Executive Officer</span>
                <span className="text-[13px] text-muted">Dawn Hospitality</span>
              </div>
            </footer>
          </article>
        </div>
      </section>

      {/* Values */}
      <section aria-label="Our values" className="bg-ink">
        <div className="shell flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,10vw,140px)]">
          <SectionHeading label="What we stand for" title="A culture of excellence, in every member of the team." className="max-w-[760px]" />
          <ul className="m-0 grid list-none grid-cols-fit-[440px] gap-px border border-gold/[0.22] bg-gold/[0.22] p-0">
            {values.map((v) => (
              <li
                key={v.title}
                className="flex flex-col items-center gap-4 bg-ink p-[clamp(32px,4vw,52px)] text-center sm:items-start sm:text-left"
              >
                <ArchBullet size={36} className="bg-gold" />
                <h3 className="m-0 font-serif text-[clamp(30px,3vw,40px)] leading-[1.08] font-normal">{v.title}</h3>
                <p className="m-0 max-w-[440px] text-[15px] leading-[1.75] font-light text-white/75">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Let's make your property a place guests remember." cta="Talk to us" />
    </>
  );
}
