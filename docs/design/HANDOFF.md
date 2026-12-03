# Handoff: Dawn Hospitality marketing site

## Overview
Five-page marketing website for **Dawn Hospitality**, a short-term rental management company in Kampala, Uganda. The site explains its services to property owners and collects property-assessment enquiries.

Office: AAA Complex, First Floor, Bukoto–Kisaasi Road, Kampala.
Target repo: `Hwezah/Dawn-Hospitality-` (currently empty — a fresh build).

## About the design files
Everything in `design/` is a **design reference built in HTML**: a working prototype that shows the intended look, copy and behaviour. It is not production code to ship.

The task is to **recreate these designs in a real framework**. If there's no codebase yet, the recommended stack is Next.js (App Router) with Tailwind CSS or CSS Modules, deployed to Netlify.

To view the prototypes, serve the `design/` folder over HTTP (for example `npx serve design`) and open `Dawn Hospitality.dc.html`. Each `.dc.html` file has three parts:
- markup between `<x-dc>` tags, where `{{ }}` marks a value filled in at runtime;
- a logic class in a `<script data-dc-script>` tag;
- a shared runtime in `support.js`.

Treat the logic classes as a spec for content and responsive behaviour.

## Fidelity
**High-fidelity.** Colours, type, spacing, copy and responsive rules are final. Recreate them exactly.

## Global layout
- **Content width:** max 1240px, centred.
- **Side padding:** `clamp(20px, 4vw, 48px)`.
- **Section vertical padding:** usually `clamp(64–72px, 9–10vw, 120–140px)`.
- **Grids:** most two-column layouts use `repeat(auto-fit, minmax(min(100%, 400–420px), 1fr))`, so they stack naturally on narrow screens.
- **Section backgrounds:** sections rotate through four backgrounds:
  - dark green `#010f03`
  - white `#ffffff`
  - cream `#f7f2ea`
  - gold `#dfb36f`, used only for the call-to-action band at the bottom of a page.

## Breakpoints and mobile rules (important — the client asked for these explicitly)
**Navigation:**
- Wider than 860px: inline nav links plus a "List your property" button.
- 860px or narrower: hamburger menu.

**Mobile portrait (under 600px):**
- **Text alignment:** section labels, headings, intro paragraphs, step cards, footer and calls to action are **centred**. Lists of services, owner promises, report rows and form fields stay **left-aligned**.
- **Single buttons:** `width: 90%`, centred.
- **Pairs of buttons:**
  - The container is 90% wide and centred, with `justify-content: space-between` and `flex-wrap: wrap`.
  - Each button is `flex: 1 1 auto`, so a button that wraps to its own line takes the full 90% width.
- **No text wrapping inside any button** (`white-space: nowrap`). If a label is too long, use shorter text instead. For example, the home hero button reads "Request a property assessment" on desktop and "Get an assessment" on mobile.
- **Property-type option buttons** on the Contact form: `flex: 1 1 auto`, so each row fills the full width like a collage.

**Under 900px:** the large decorative arch outlines are hidden.

**Whole site:** never allow horizontal overflow (`overflow-x: hidden` on html and body).

## Shared components

### Header (`SiteHeader.dc.html`)
**Bar:**
- Sticky to the top, about 67px tall.
- Background `rgba(1,15,3,0.92)` with `backdrop-filter: blur(10px)`.
- Bottom border `1px solid rgba(223,179,111,0.18)`.
- Padding `16px` top and bottom, side padding as in Global layout.

**Logo:**
- `assets/dawn-mark.png`, 34px tall.
- Wordmark "DAWN HOSPITALITY" in Poppins 400, `clamp(12px, 3.4vw, 15px)`, letter-spacing `clamp(2px, 0.9vw, 6px)`, white.
- Links to Home.

**Desktop nav:**
- Links: Services, Approach, For owners, Contact.
- Poppins 13px, `rgba(255,255,255,0.8)`, gold on hover.
- The active page's link is gold `#dfb36f` with a 1px gold underline (border-bottom, padding-bottom 4px).
- Button: "List your property", background `#dfb36f`, text `#010f03`, 13px weight 500, padding `11px 34px`, radius 2px; hover background `#cd9f5f`.

**Hamburger button:**
- 48×44px.
- Three **thin, long, spaced** lines, each 32×1px, white, at top positions 13, 21 and 29px.
- When open, they animate into an X: line 1 rotates 45°, line 2 fades to opacity 0, line 3 rotates −45°, all moved to top 21px. Transition: 0.3s ease.

**Mobile menu:**
- Full-screen fixed overlay, background `#010f03`.
- Padding-top 107px, so the content starts below the header; the header stays above the overlay so the X stays visible.
- **Page scroll is locked while the menu is open** (`overflow: hidden` on html and body).
- No border above the first item.
- Items: Home, Services, Approach, For owners, Contact.
  - Cormorant Garamond 34px.
  - Padding 16px top and bottom, bottom border `1px solid rgba(255,255,255,0.1)`.
  - The active item is gold.
  - Centred under 600px.
- Then the "List your property" button (90% width, centred, padding `17px 24px`).
- Then the office address: 13px, `rgba(255,255,255,0.6)`, centred under 600px.

### Footer (`SiteFooter.dc.html`)
**Layout:** an auto-fit grid of three columns, each at least 220px:
1. The mark (44px tall) and wordmark (14px, letter-spacing 0.36em).
2. "Explore" links.
3. "Office" with the address.

**Column labels:** 11px, uppercase, letter-spacing 0.24em, gold.

**Bottom bar:**
- Top border `rgba(255,255,255,0.1)`, 12px text at `rgba(255,255,255,0.55)`.
- Text: "© 2026 Dawn Hospitality" and "Short-term rental management · Uganda & East Africa".
- Under 600px: everything is centred and the bottom bar stacks into a column.

## Screens

### 1. Home (`Dawn Hospitality.dc.html`)
1. **Hero (dark).**
   - Section label: "Short-term rental management · Kampala".
   - H1: "Your property, *professionally* hosted." The italic word is gold. Cormorant Garamond 400, `clamp(46px, 6.4vw, 88px)`, line-height 1.02.
   - Intro paragraph (Poppins 300, 15–17px, line-height 1.75, 78% white).
   - Two buttons, see Buttons under Design tokens:
     - primary (gold), padding `16px 48px`, links to Contact;
     - outline, padding `15px 46px`, links to Services.
   - Right column: an arch-topped photo at 4:5 ratio (`border-radius: 999px 999px 2px 2px`, 1px gold border at 35% opacity), with the D mark overlapping its bottom-left corner.
   - A setting lets the hero show a large logo mark instead of the photo.
2. **Platforms strip.**
   - Gold hairline borders top and bottom.
   - Label "Listed & managed on", then "Airbnb · Booking.com · Vrbo" in Cormorant 22–30px.
3. **What we do (white).**
   - A large serif statement (`clamp(30px, 3.8vw, 52px)`).
   - Four featured services in an auto-fit grid (min 250px) with a 1px `#010f03` top border.
   - Each card: a number (Cormorant 44px, `#8a6530`, weight 400), a title (Poppins 18px, weight 500) and a short description. Each card links to `/services#<id>`.
   - Outline button: "All eight services".
4. **Approach teaser (dark).**
   - Four steps; each has a 1px gold top border (35% opacity).
   - **Gold half-circle number badge:** 76×38px, `border-radius: 76px 76px 0 0`, number in Cormorant 28px weight 400, colour `#010f03`.
   - Title in Cormorant 30px.
   - Button: "See our approach".
5. **Owners teaser (cream).**
   - Photo at 5:4.
   - Three promises, each with a small half-circle bullet (18×9px, `#cd9f5f`).
   - Dark button: "Why owners choose us".
6. **Mission (dark, centred).**
   - D mark (64px).
   - "Building a stronger, more professional short-term rental industry in Uganda and across East Africa." in Cormorant 28–44px.
7. **Call-to-action band (gold).**
   - "Ready to see what your property could earn?"
   - Dark button: "Get in touch".

### 2. Services (`Services.dc.html`)
1. **Hero (dark).**
   - H1: "Everything a rental needs, *handled*."
   - Right column: an index of the 8 services as anchor links. Numbers in Cormorant 26px gold; titles 14px.
2. **Service list (white).** Eight rows, each with:
   - id;
   - number (Cormorant `clamp(64px, 7vw, 92px)`, `#cd9f5f`);
   - H2 title (Cormorant 500, 28–38px);
   - description (16px, weight 300);
   - three "includes" tags (13px, padding `8px 14px`, border `#e4dccd`, background `#faf7f2`).
   - A full-width 21:9 photo sits between services 4 and 5.
   - Service ids: management, listing, guests, housekeeping, quality, pricing, marketing, reporting.
3. **Platforms (dark, centred).**
   - Airbnb / Booking.com / Vrbo in Cormorant 36–54px, in a three-column grid with gold hairlines.
   - Supporting line beneath.
4. **Call-to-action band (gold):** "Hand it over. We'll take it from here."

### 3. Approach (`Approach.dc.html`)
1. **Hero (dark, centred).**
   - A solid gold half-circle, 120×60px.
   - H1: "From handover to *first booking*."
2. **Steps.** Four rows (Assess, Prepare, Host, Report). Each row has:
   - a 124×62px gold half-circle badge with the number in Cormorant 38px;
   - an H2 in Cormorant `clamp(40px, 4.6vw, 64px)`;
   - a paragraph;
   - a "You get" list of three items.
3. **Arch image.** Ratio 16:7, `border-radius: 999px 999px 0 0`.
4. **Rhythm (cream).** Three white cards: "Every booking", "Every week" and "Every month", each with three items and half-circle bullets.
5. **Call-to-action band:** "Step one starts with a conversation." with the button "Book an assessment".

### 4. For owners (`Owners.dc.html`)
1. **Hero (cream).**
   - H1: "A profitable investment, not a *second job*." The accent colour is `#8a6530`.
   - Arch photo at 4:5.
   - Dark button: "List your property".
2. **Four promises (dark).**
   - A 2×2 grid with 1px gold gaps (each cell min 440px wide).
   - Number in Cormorant 44px gold; title in Cormorant 30–40px.
3. **Property types (white).** Four cards: Apartments, Houses & villas, Serviced units, Portfolios. Each has an arch-topped square photo, a title and one line of text.
4. **Monthly report (dark).**
   - Left: copy.
   - Right: a stylised report card on cream with a 4px gold top border and four rows: Occupancy, Revenue, Reviews, Costs, each with a description. No numbers are shown.
5. **Call-to-action band:** "Find out what your property could earn."

### 5. Contact (`Contact.dc.html`)
1. **Hero.**
   - Left: H1 "Tell us about your *property*.", intro, then the office address in Cormorant 28px.
   - Right: the form card, background `#0b1d0f`, 1px border in gold at 22%.
2. **What happens next (cream).** Three steps (We review, We visit, We propose), each with a 76×38px `#cd9f5f` half-circle badge.
3. **Office image.** Full width at 21:8, for a map or a photo of AAA Complex.

## Interactions and behaviour
**Contact form fields:**
- Full name — required.
- Phone or email — required.
- Property type — a single-select group of buttons: Apartment, House / villa, Serviced unit, Portfolio. The default is Apartment. The selected button has a gold fill with dark text; the others are transparent with a 30% white border.
- Location of the property — optional, placeholder "e.g. Naguru, Kampala".
- Anything else we should know — optional textarea.

**Field styling:**
- Underline style: transparent background, bottom border 30% white, turning gold on focus.
- Labels: 12px, letter-spacing 0.08em, 70% white.

**On submit:**
- The form is replaced by a confirmation: the D mark, "Thank you, {first name}.", "We've received your details and will be in touch within one working day.", and a "Send another" button that resets the form.
- **Real submission still needs to be built.** Netlify Forms is suggested (`data-netlify="true"`).

**Hover states:**
- Gold buttons change to `#cd9f5f`.
- Outline buttons get a full gold border and gold text.
- Dark buttons on light backgrounds change to `#0b1d0f` with gold text.
- Links turn gold.

## State
- Window width (for the 600, 860 and 900px rules — CSS media queries are fine in production).
- Whether the menu is open (and the scroll lock tied to it).
- Contact form: selected property type, and whether the form has been submitted.

## Design tokens
**Colours:**

| Use | Value |
|---|---|
| Primary dark | `#010f03` |
| Gold (brand) | `#dfb36f` |
| Gold, deeper (brand; hover and bullets) | `#cd9f5f` |
| White | `#ffffff` |
| Cream | `#f7f2ea` |
| Card dark | `#0b1d0f` |
| Gold text on light backgrounds (for contrast) | `#8a6530` |
| Hairline on light backgrounds | `#e4dccd` |
| Hairline on cream | `#d9cdb8` |
| Body text on light backgrounds | `#3a463c` |
| Muted text on light backgrounds | `#4a564c` |

The four brand colours (primary dark, the two golds and white) come from the brand PDF.

**Typography:**
- **Cormorant Garamond** 400/500 and italic 400: headings, numbers, display text. Numbers are **never bold**.
- **Poppins** 300/400/500: body text and UI.
- **Section labels:** 12px, uppercase, letter-spacing 0.32em, gold (`#8a6530` on light backgrounds).

**Shape:**
- Button radius 2px; otherwise square corners.
- **Brand motif:** the sun or half-circle from the D logo. It appears as arch-topped images, half-circle number badges, half-circle bullets and large thin arch outlines (desktop only).

**Buttons:**
- Poppins 14px.
- Primary weight 500.
- Padding `16–17px 48–52px`.

## Assets
- `design/assets/dawn-mark.png`: the gold D mark with a transparent background, cropped from page 5 of the brand PDF. If possible, get the original vector file from the client.
- `brand/Dawn Hospitality brand.pdf`: the client's brand reference, containing the logo and colours.
- **Photos:** none supplied yet; every image area is an empty placeholder. Image ids: `hero-property`, `owners-interior`, `services-band`, `approach-arch`, `owners-hero`, `type-apartment`, `type-house`, `type-serviced`, `type-portfolio`, `contact-office`.
- **Fonts:** Google Fonts — Cormorant Garamond and Poppins.

## Suggested routes
`/` (Home), `/services`, `/approach`, `/owners`, `/contact`.

## Files
- `design/Dawn Hospitality.dc.html` — Home
- `design/Services.dc.html`
- `design/Approach.dc.html`
- `design/Owners.dc.html`
- `design/Contact.dc.html`
- `design/SiteHeader.dc.html` — shared header and mobile menu
- `design/SiteFooter.dc.html` — shared footer
- `design/support.js` and `design/image-slot.js` — runtime for the prototypes only; do not port these.
