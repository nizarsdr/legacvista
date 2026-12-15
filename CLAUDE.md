# LegaC Vista Properties: design language and project rules

Swiss-run real estate house for exceptional residences and select commercial property in the UAE
(Dubai, Abu Dhabi, Ras Al Khaimah). Part of the LegaC group (LegaC Capital AG, Zug; LegaC LLC, Dubai).
The site should feel like a Swiss private bank crossed with an architecture monograph, set in a vertical city:
precise, calm, expensive. **Restraint is the brief.**

## Concept

A real company site first: a conventional home page, real content pages, listings presented as clear data
sheets (floor, orientation, view, area, charges, title). English only for now; the locale segment and RTL
foundations are kept so Arabic can be added back.

## Palette (closed: Tailwind defaults are reset in `app/globals.css`)

| Token | Hex | Use |
|---|---|---|
| `navy` | #141C2B | Text; dark sections (inverted to white type) |
| `navy-2` | #2A3F5A | Hairlines (at 26% as `rule`), UI, secondary text (`muted`) |
| `white` | #FFFFFF | Type on navy; surfaces |
| `mist` | #F4F6F8 | Main light background |
| `steel` | #9DB4CF | Signal accent, sparingly: hover, active, map pins, live indicator |

- No red, orange, gold, pink, purple or teal, anywhere, ever.
- Steel fails AA as text on light grounds: use it on navy, or as a non-text accent on light.
- Inverted sections use the `theme-dark` class, which remaps `rule`, `muted` and the focus colour.

## Typography

- Latin: Neue Haas Grotesk (licence pending) → **Inter Tight** stand-in → Helvetica Neue → Arial. No serif.
- Arabic (kept for a later Arabic version): IBM Plex Sans Arabic.
- Display: light (300), tight tracking (-0.03em). Scale tokens `text-display-xl/l/m`, `text-lead`, `text-body`, `text-small`.
- Labels: `.label`, small uppercase, tracking 0.12em, weight 500.
- Tabular numerals everywhere (set on `body`).
- Arabic: no letter-spacing, no uppercase, looser leading (handled globally). Latin islands inside Arabic
  pages get `lang="en"` (keeps tracking) and `<bdi>` or `dir="ltr"` where order matters.

## Grid and details

- 12-column grid (`.grid-12`, 4 columns below 48rem) inside `.frame` (fluid margins, 2560px cap).
- 1px hairlines only to separate rows of data. Square corners. Hairline buttons (`.btn-line`), wipe underlines.
- Shift + G overlays the grid in the browser.

## Motion (owner feedback: "the scrolling effect is annoying, it doesn't feel like a realistic company")

- None beyond short hover transitions and the lightbox fade. No smooth scrolling, scroll-linked effects,
  pinned sections, preloader, reveals, self-drawing SVG, cursor, grain or marquee. GSAP and Lenis were removed.
- One number where one is needed. No section numbers, counters, coordinates on display surfaces.

## Components

- `PropertyCard`: listing card (home, gallery). Shows the advertising permit.
- Index (`IndexView`): filter state in the URL (`?emirate=&community=&type=&beds=&price=&status=&sort=&dir=&view=`),
  table or gallery. Whole rows are links via a stretched `::after`. Never put an absolutely positioned
  pseudo-element on a `<tr>` (Chromium gives it a column); use an inset shadow on the first cell.
- Property page: data sheet, photographs (dialog lightbox), schematic plan, straight-line distances, building
  note, enquiry form. Labels on the plan are HTML positioned in %; the drawing is physical (`[direction:ltr]`).
- `EnquiryPanel`: listing enquiry, or with `subject` the general contact form. Formspree endpoints in
  `content/site.ts`; while they contain "[", the form says it is not connected and sends nothing.
- Long text (journal, legal) uses `Block[]` content rendered by `Prose`.
- Distances are straight-line from community reference points (content/landmarks.ts). Never quote travel times.
- Listings are only published through `lib/listings.ts`, which drops any property without a permit number.

## Banned

Generic gradient heroes, stock photography, stock skyline carousels, emoji, gold, neon, red, heart/save icons,
rounded-pill buttons, drop shadows, purple/blue "AI" gradients, countdown banners, template feel,
"Invest in your dream", "luxury lifestyle", "once in a lifetime", exclamation marks.

## Copy and compliance

- Swiss restraint: short factual sentences. Let data and photography carry it.
- No investment-return claims: no yields, no "guaranteed ROI", no "capital appreciation".
- Property information is indicative and subject to verification.
- Every listing must display its advertising permit number (Trakheesi / DLD). **A listing must not go live without it.**
- Never invent licence, ORN, permit or trade-licence numbers. Placeholders stay visibly bracketed.
- Interface copy lives in `content/dictionaries/en.ts`; page copy in `content/pages/*.ts` and `content/journal.ts`.
- The site is operated by LegaC Vista Properties and is separate from the investment activities of LegaC Capital AG.

## Tech

- Next.js 16 App Router, TypeScript strict, Tailwind v4 (tokens in `app/globals.css`), `proxy.ts` for locale redirect.
- Routes under `app/[locale]` (en only for now), statically generated. `PageProps` / `LayoutProps` are global generated types.
- Logical CSS properties only (`ms-`, `pe-`, `start-`, `border-s`), never left/right.
- `npm run build` must pass; review screenshots at 1440 and 390 after every change.
- `node scripts/export-logo.mjs` regenerates the outlined logo files in `public/brand/`.
