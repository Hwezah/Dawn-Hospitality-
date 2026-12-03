import { LogoMark } from "@/components/ui/logo-mark";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="shell flex flex-col items-center gap-7 py-[clamp(80px,11vw,150px)] text-center">
      <LogoMark height={64} />
      <p className="eyebrow m-0 text-gold">Page not found</p>
      <h1 className="m-0 font-serif text-[clamp(40px,5vw,64px)] leading-[1.05] font-normal text-balance">
        This room isn&rsquo;t on the <em className="text-gold">listing</em>.
      </h1>
      <ButtonLink href="/" layout="none" className="w-[90%] px-12 py-4 sm:w-auto">
        Back to home
      </ButtonLink>
    </section>
  );
}
