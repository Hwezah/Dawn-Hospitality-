import type { Metadata } from "next";
import { ArchBadge, ArchOutline } from "@/components/ui/arch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageSlot } from "@/components/ui/image-slot";
import { ContactForm } from "@/components/contact/contact-form";
import { nextSteps } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your property. We'll review it and come back with a management plan and an honest view of its earning potential.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="contact-title" className="relative overflow-hidden">
        <ArchOutline className="-bottom-px -left-[160px] h-[320px] w-[640px] border-gold/[0.14]" />
        <div className="shell relative grid grid-cols-fit-[400px] items-start gap-[clamp(48px,6vw,88px)] py-[clamp(56px,9vw,120px)]">
          <div className="flex flex-col gap-[26px] text-center sm:text-left">
            <Eyebrow>Contact</Eyebrow>
            <h1 id="contact-title" className="m-0 font-serif text-[clamp(44px,6vw,80px)] leading-[1.02] font-normal text-balance">
              Tell us about your <em className="text-gold">property</em>.
            </h1>
            <p className="m-0 max-w-[440px] self-center text-base leading-[1.75] font-light text-white/75 sm:self-start">
              We&rsquo;ll review it and come back with a management plan and an honest view of its earning potential.
            </p>
            <div className="flex flex-col gap-2 border-t border-white/[0.12] pt-[22px]">
              <span className="kicker text-gold">Visit our office</span>
              <address className="font-serif text-[28px] leading-[1.25] not-italic">
                {site.office.line1}
                <br />
                {site.office.line2}
              </address>
            </div>
          </div>
          <div className="border border-gold/[0.22] bg-card p-[clamp(26px,3.5vw,44px)]">
            <ContactForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="next-title" className="bg-cream text-ink">
        <div className="shell flex flex-col gap-[clamp(40px,5vw,56px)] py-[clamp(72px,10vw,130px)]">
          <h2
            id="next-title"
            className="m-0 text-center font-serif text-[clamp(36px,4.4vw,58px)] leading-[1.05] font-normal sm:text-left"
          >
            What happens next
          </h2>
          <ol className="m-0 grid list-none grid-cols-fit-[260px] gap-[clamp(28px,3vw,40px)] p-0">
            {nextSteps.map((x) => (
              <li
                key={x.n}
                className="flex flex-col items-center gap-3.5 border-t border-ink pt-6 text-center sm:items-start sm:text-left"
              >
                <ArchBadge tone="deep">{x.n}</ArchBadge>
                <h3 className="m-0 font-serif text-[28px] leading-[1.1] font-medium">{x.title}</h3>
                <p className="m-0 text-sm leading-[1.7] font-light text-muted">{x.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Our office" className="bg-ink">
        <div className="relative aspect-[21/8] min-h-[280px] w-full overflow-hidden">
          <ImageSlot id="contact-office" sizes="100vw" />
        </div>
      </section>
    </>
  );
}
