# LegaC Vista Properties: handover

Live preview: https://legac-vista.vercel.app (Vercel project `legac-vista`, deploys on every push to
`claude/nice-heisenberg-apfn2n`; protected by Vercel login).

## Design decisions

**Direction.** A Swiss private bank crossed with an architecture monograph, then simplified twice on
your feedback: first fewer numbers and lines, then no scroll effects, so it reads as a real company.
What is left is a conventional site with a quiet, exact voice. LegaC Vista presents itself as a
Swiss real estate house in the UAE. Character comes from place: each community has its own page on
what it is like to live there, and the placeholder images are lit in warm Gulf light.

**Palette.** Closed: navy #141C2B, navy-2 #2A3F5A, white, mist #F4F6F8, steel #9DB4CF. Tailwind's
default colours are reset, so red, gold, purple and the like cannot be used by accident. Light pages on
mist, white bands to separate sections, navy for the contact band and footer.

**Type.** One grotesk throughout (Inter Tight, standing in for Neue Haas Grotesk once licensed), light
weight for headings, tabular figures for prices and areas. Small uppercase labels name each section.

**Layout.** A 12-column grid with fluid margins. Square corners, hairline buttons, 1px rules only where
they separate rows of data. No shadows, gradients, pills, emoji or heart icons.

**Motion.** None beyond short hover transitions and the photo viewer's fade. Smooth scrolling, pinned
sections, preloader, reveals and drawing animations were removed with their libraries (GSAP, Lenis).

**Listings.** Each property is a data sheet: type, floor, size, bedrooms, views and facing, tenure,
completion, permit. Then photographs, a schematic plan, straight-line distances and a building note,
with the price and an enquiry form beside them. The index is a filterable table or a gallery, with
filters kept in the URL so a search can be shared.

**Compliance.**
- Every listing shows its advertising permit, on the card and on the data sheet.
- `lib/listings.ts` refuses to publish a listing without a permit number. The build check
  (`scripts/check-listings.mjs`) fails without one, and with `STRICT_LISTINGS=1` it also fails on
  placeholder permits. Set that in the production build before launch.
- No return, yield or price forecasts anywhere. Figures are labelled indicative.
- The disclaimer and the separation from LegaC Capital AG are in the footer on every page.
- Licence numbers are never invented: placeholders stay visible in [brackets].

**Language.** English only, at your request. The `/en` URL segment, right-to-left CSS and the Arabic
font are kept, so Arabic can be added back with a dictionary and page copy.

## Checks (final pass)

- `npm run build` and `tsc` clean; 25 pages statically generated.
- axe (WCAG 2.1 AA and best practice): no issues on any page at 1440 and 390 px.
- Lighthouse (mobile): performance 93 to 96, accessibility, best practices and SEO 100. No layout
  shift. LCP about 2.6 s on a simulated slow phone; real photography should be compressed to keep it there.
- Keyboard: skip link, mobile menu (Escape closes and returns focus), photo viewer, form validation.
- No console errors; no horizontal overflow on any page at either width.
- Sitemap, robots.txt and company structured data (schema.org RealEstateAgent).

## File structure

```
app/[locale]/        home, collection, property/[ref], communities (+ [slug]), advisory, about,
                     journal (+ [slug]), contact, legal, system (internal design reference)
app/sitemap.ts, robots.ts
components/          brand (logo), chrome (nav, footer), page (header, prose),
                     listings (index, card), property (plan, gallery, enquiry/contact form)
content/site.ts      company, offices, licences, form endpoints, email, WhatsApp
content/dictionaries/en.ts   interface copy
content/pages/       about, advisory, communities, contact, legal copy
content/journal.ts   the three articles
content/properties.ts        the 8 listings
content/plates.ts    image registry: swap an entry for a real photograph, keep its id
lib/                 listings (permit gate, filters), formatting, floor plans, distances
```

## Placeholders to replace before launch

**Company** (`content/site.ts`, shown in footer, About, Contact, Legal)
- Production domain (now `www.legacvista.example`; also used by the sitemap)
- Brokerage licence no., RERA ORN, DED / DLD trade licence no.
- Office address lines, Dubai and Zug; legal form of the Dubai entity
- Email (`office@legacvista.example`), WhatsApp number, telephone, office hours
- Form endpoints: create two Formspree forms (enquiry, contact) and paste their IDs. Until then
  the forms say they are not connected and send nothing.

**Team** (`content/pages/about.ts`): four names, their roles, three broker registration numbers (BRN),
and portraits.

**Listings** (`content/properties.ts`): all eight are invented. Replace with real listings, each with
its advertising permit number and the issuing authority (Abu Dhabi and Ras Al Khaimah authorities are
marked "to confirm"), building and developer names, figures, and the developer's floor plan (the
current plans are generated diagrams).

**Imagery** (`content/plates.ts`): every photograph is a rendered placeholder (`npm run plates`),
kept for now at your request. Team portraits are empty frames.

**Copy to have checked**
- Legal page (imprint, privacy, terms, cookies): a draft structure for UAE and Swiss counsel, with
  bracketed gaps for retention period, privacy contact, governing law, form provider and the date.
  The page is excluded from search until approved.
- Advisory process and the three journal articles describe UAE rules in general terms; to be verified
  with counsel.
- Community profiles (`content/pages/communities.ts`) and building notes: factual drafts to check.
