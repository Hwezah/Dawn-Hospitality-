"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { LogoMark } from "@/components/ui/logo-mark";
import { buttonClasses } from "@/components/ui/button";
import { propertyTypeOptions, type PropertyTypeOption } from "@/lib/content";
import { cn } from "@/lib/cn";

const FORM_NAME = "property-assessment";

const fieldLabel = "flex flex-col gap-2 text-xs tracking-[0.08em] text-white/70";
const fieldInput =
  "border-0 border-b border-white/30 bg-transparent py-2.5 text-[15px] tracking-normal text-white outline-none transition-colors placeholder:text-white/40 focus:border-gold focus-visible:outline-none";

async function submitToNetlify(data: FormData) {
  // Netlify Forms only exists on a deployed site; simulate success locally.
  if (process.env.NODE_ENV === "development") {
    await new Promise((r) => setTimeout(r, 600));
    return;
  }
  const body = new URLSearchParams();
  data.forEach((v, k) => body.append(k, String(v)));
  const res = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`Form submission failed (${res.status})`);
}

export function ContactForm() {
  const [type, setType] = useState<PropertyTypeOption>("Apartment");
  const [sentName, setSentName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const thanksRef = useRef<HTMLHeadingElement>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError(null);
    startTransition(async () => {
      try {
        await submitToNetlify(data);
        setSentName(String(data.get("name") ?? ""));
        requestAnimationFrame(() => thanksRef.current?.focus());
      } catch {
        setError("Something went wrong sending your details. Please try again, or visit our office.");
      }
    });
  }

  function reset() {
    setSentName(null);
    setType("Apartment");
  }

  if (sentName !== null) {
    const firstName = sentName.trim().split(/\s+/)[0] || "there";
    return (
      <div role="status" className="flex flex-col items-center gap-[18px] py-5 text-center sm:items-start sm:text-left">
        <LogoMark height={46} fluid className="h-auto w-14" />
        <h3 ref={thanksRef} tabIndex={-1} className="m-0 font-serif text-4xl leading-[1.1] font-normal outline-none">
          Thank you, {firstName}.
        </h3>
        <p className="m-0 text-[15px] leading-[1.7] font-light text-white/75">
          We&rsquo;ve received your details and will be in touch within one working day.
        </p>
        <button
          type="button"
          onClick={reset}
          className={cn(
            buttonClasses("outline", "single"),
            "cursor-pointer border-gold/50 px-[38px] py-3 text-[13px] text-gold hover:border-gold hover:text-white",
          )}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="flex flex-col gap-[22px]"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p hidden>
        <label>
          Don&rsquo;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid grid-cols-fit-[200px] gap-[22px]">
        <label className={fieldLabel}>
          Full name
          <input required name="name" autoComplete="name" className={fieldInput} />
        </label>
        <label className={fieldLabel}>
          Phone or email
          <input required name="contact" autoComplete="email" className={fieldInput} />
        </label>
      </div>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-2.5 p-0 text-xs tracking-[0.08em] text-white/70">Property type</legend>
        <input type="hidden" name="propertyType" value={type} />
        <div role="radiogroup" aria-label="Property type" className="flex flex-wrap gap-2">
          {propertyTypeOptions.map((label) => {
            const on = label === type;
            return (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setType(label)}
                className={cn(
                  "flex-[1_1_auto] cursor-pointer rounded-[2px] border px-4 py-[9px] text-center text-[13px] whitespace-nowrap transition-colors",
                  on ? "border-gold bg-gold text-ink" : "border-white/30 bg-transparent text-white hover:border-gold/70",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className={fieldLabel}>
        Location of the property
        <input name="location" placeholder="e.g. Naguru, Kampala" autoComplete="off" className={fieldInput} />
      </label>

      <label className={fieldLabel}>
        Anything else we should know
        <textarea name="notes" rows={3} className={cn(fieldInput, "resize-y")} />
      </label>

      {error && (
        <p role="alert" className="m-0 flex items-start gap-2 text-sm text-gold">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={cn(
          buttonClasses("gold", "single"),
          "mt-2 inline-flex cursor-pointer items-center justify-center gap-2 border-0 px-[52px] py-[17px] disabled:cursor-wait disabled:opacity-80",
        )}
      >
        {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {pending ? "Sending…" : "Request an assessment"}
      </button>
    </form>
  );
}
