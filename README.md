# Dawn Hospitality — marketing site

Five-page marketing website for **Dawn Hospitality**, a short-term rental management company in Kampala, Uganda.

**Stack:** Next.js 16 (App Router, React Server Components, static prerendering) · React 19 · TypeScript · Tailwind CSS v4 (CSS-first `@theme` tokens) · React Context (mobile-menu state) · Lucide icons · `next/font` (Cormorant Garamond + Poppins) · `next/image` · Netlify Forms.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-checks too)
```

Node 22 (see `.nvmrc`).

## Structure

```
src/
  app/                 routes: / , /services, /approach, /owners, /about, /contact (+ sitemap, robots, icons, OG image)
  components/
    layout/            SiteHeader (sticky bar, hamburger, full-screen mobile menu), SiteFooter
    sections/          CtaBand, SectionHeading
    contact/           ContactForm (client component, Netlify Forms)
    ui/                ButtonLink/ButtonPair, Eyebrow, ArchBadge/ArchBullet/ArchOutline, ImageSlot, LogoMark
  context/             MenuProvider — open state, scroll lock, Esc / route-change / resize close
  lib/                 site config, page copy (content.ts), image registry (images.ts)
public/
  images/dawn-mark.png the gold D mark
  __forms.html         static form definition so Netlify detects the contact form
docs/                  original design hand-off (HTML prototypes + spec) and brand PDF
```

## Responsive rules (from the design hand-off)

Custom Tailwind breakpoints in `src/app/globals.css`:

| Breakpoint | Rule |
|---|---|
| base (< 600px) | mobile portrait — headings, labels, intros, step cards, footer and CTAs centred; single buttons 90% wide; button pairs 90% wide, `space-between`, wrap to full width |
| `sm:` ≥ 600px | desktop alignment |
| `nav:` > 860px | inline nav + "List your property" (hamburger below) |
| `deco:` ≥ 900px | large decorative arch outlines |
| `wide:` ≥ 1100px | header wordmark shown next to the D mark (861–1099px shows the mark only, so five nav links fit) |

No button text wraps (`white-space: nowrap`); `overflow-x: hidden` on `html` and `body`.

## Photos

No photography has been supplied yet, so every image area shows a branded placeholder. To add one, put the file in `public/images/` and set `src` for its id in `src/lib/images.ts` (ids: `hero-property`, `owners-interior`, `services-band`, `approach-arch`, `owners-hero`, `type-apartment`, `type-house`, `type-serviced`, `type-portfolio`, `contact-office`, `ceo-portrait`).

To show the big logo mark instead of a photo in the home hero, set `heroVisual: "mark"` in `src/lib/site.ts`.

## Contact form

The form posts to `/__forms.html` as `property-assessment` (Netlify Forms, with a honeypot). Submissions appear in the Netlify dashboard under **Forms**; set up email notifications there. In `npm run dev` the submission is simulated.

## Deploy

Netlify builds `main` automatically (`netlify.toml`: `npm run build`, Next.js runtime auto-detected). Optionally set `NEXT_PUBLIC_SITE_URL` to the custom domain for canonical URLs and the sitemap.
