import type { Metadata } from "next";
import { ArchBadge, ArchBullet } from "@/components/ui/arch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageSlot } from "@/components/ui/image-slot";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/sections/section-heading";
import { rhythm, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "From handover to first booking: assess, prepare, host and report — then a steady rhythm of hosting, upkeep and reporting.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return (
    <>
      <section aria-labelledby="approach-title" className="relative overflow-hidden">
        <div className="shell flex flex-col items-center gap-[26px] pt-[clamp(64px,10vw,140px)] pb-[clamp(48px,6vw,80px)] text-center">
          <div aria-hidden className="arch h-[60px] w-[120px] bg-gold" />
          <Eyebrow>Our approach</Eyebrow>
          <h1
            id="approach-title"
            className="m-0 max-w-[980px] font-serif text-[clamp(44px,6.4vw,92px)] leading-[1.02] font-normal text-balance"
          >
            From handover to <em className="text-gold">first booking</em>.
          </h1>
          <p className="m-0 max-w-[560px] text-[clamp(15px,1.3vw,17px)] leading-[1.75] font-light text-white/[0.78]">
            A clear, four-step start — then a steady rhythm of hosting, upkeep and reporting that keeps your property
            performing.
          </p>
        </div>
      </section>

      <section aria-label="Steps" className="bg-ink">
        <ol className="shell m-0 flex list-none flex-col pb-[clamp(72px,10vw,140px)]">
          {steps.map((st) => (
            <li
              key={st.n}
              className="grid grid-cols-fit-[300px] items-start gap-x-[clamp(32px,6vw,96px)] gap-y-6 border-t border-gold/25 py-[clamp(40px,5vw,64px)] text-center sm:text-left"
            >
              <div className="flex flex-col items-center gap-[18px] sm:items-start">
                <ArchBadge size="lg">{st.n}</ArchBadge>
                <h2 className="m-0 font-serif text-[clamp(40px,4.6vw,64px)] leading-none font-normal">{st.title}</h2>
              </div>
              <p className="m-0 text-base leading-[1.8] font-light text-pretty text-white/[0.78]">{st.body}</p>
              <div className="flex flex-col items-center gap-2.5 sm:items-start">
                <span className="kicker text-gold">You get</span>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {st.out.map((o) => (
                    <li key={o} className="text-sm leading-[1.6] text-white">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Our team at work" className="bg-ink">
        <div className="shell">
          <div className="arch relative aspect-[16/7] min-h-[240px] w-full overflow-hidden border border-b-0 border-gold/30">
            <ImageSlot id="approach-arch" sizes="(min-width: 1240px) 1144px, 100vw" />
          </div>
        </div>
      </section>

      <section aria-label="After go-live" className="bg-cream text-ink">
        <div className="shell flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,10vw,140px)]">
          <SectionHeading
            tone="light"
            label="After go-live"
            title="A steady rhythm, so nothing is left to chance."
            className="max-w-[720px]"
          />
          <div className="grid grid-cols-fit-[280px] gap-[clamp(20px,2.5vw,32px)]">
            {rhythm.map((r) => (
              <div key={r.when} className="flex flex-col gap-5 border border-line bg-white p-[clamp(28px,3vw,40px)]">
                <h3 className="m-0 text-center font-serif text-[32px] leading-[1.1] font-medium text-ink sm:text-left">{r.when}</h3>
                <ul className="m-0 flex list-none flex-col border-t border-line p-0">
                  {r.items.map((i) => (
                    <li
                      key={i}
                      className="grid grid-cols-[24px_1fr] gap-3 border-b border-line-soft py-3.5 text-sm leading-[1.55] text-body"
                    >
                      <ArchBullet size={14} className="mt-[7px]" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Step one starts with a conversation." cta="Book an assessment" />
    </>
  );
}
