# LegaC Vista Properties

Website for LegaC Vista Properties: exceptional residences and select commercial property in Dubai,
Abu Dhabi and Ras Al Khaimah. Part of the LegaC group.

Next.js (App Router) · TypeScript · Tailwind CSS v4. English (the RTL foundations for Arabic are kept).

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en
npm run build      # static generation of every locale route
```

Design rules: [CLAUDE.md](./CLAUDE.md). Design decisions, checks and the placeholder list: [HANDOVER.md](./HANDOVER.md). Internal design reference: `/en/system`.

## Structure

```
app/[locale]/        home, collection, property/[ref], communities, advisory, about,
                     journal (+ [slug]), contact, legal, system (internal)
app/fonts/           self-hosted fonts (SIL OFL)
components/brand/    Mark, Logo
components/chrome/   Nav (+ mobile overlay), Footer, navItems
components/grid/     SectionHead, GridOverlay
components/page/     PageHeader, Prose (long-form blocks)
components/listings/ IndexView (filters, sort, table/gallery), PropertyCard
components/property/ FloorPlan, Gallery (dialog lightbox), EnquiryPanel (listing + contact form)
content/             site.ts (company, offices, regulatory and form placeholders), dictionaries/en.ts,
                     pages/*.ts (about, advisory, communities, contact, legal), journal.ts (3 articles),
                     plates.ts (image registry), properties.ts (8 PLACEHOLDER listings),
                     communities.ts, landmarks.ts
lib/                 i18n, fonts, seo, format; types.ts (CMS-ready Property model),
                     listings.ts (permit gate, filters, sort), listingView.ts (display strings),
                     floorplan.ts (PLACEHOLDER schematic plans), geo.ts (distances)
scripts/check-listings.mjs  prebuild gate: fails without a permit number (STRICT_LISTINGS=1 also
                     fails on placeholders; set it in the production build)
proxy.ts             redirects / to /en
public/brand/        outlined logo SVGs (navy, white)
public/plates/       placeholder imagery, rendered by scripts/render-plates.mjs (npm run plates)
```

## Status

Stages 1–4 built the foundation, index and property page. After owner feedback the motion layer and the
instrument-style gimmicks (view simulator, cross-section, scale ruler, schematic map) were removed, the
site became English only, and the content pages were written: about, advisory, communities, journal,
contact, legal. Remaining: real photography, SEO (sitemap, robots, JSON-LD), an accessibility pass.

All licence numbers, addresses, team names, permits, form endpoints and imagery are placeholders and are
marked as such in code. Advisory, journal and legal texts must be checked by counsel before launch.

## Placeholder photography

`npm run plates` renders architectural massing scenes with Three.js in headless Chromium
(specs in `scripts/plates/specs.mjs`), grades them (desaturated, fine grain), stamps them
"PLACEHOLDER PLATE" and writes `content/plates.generated.json` with blur placeholders.
To use real photography, replace an entry in that registry (same id) with the photo's path,
size and blurDataURL.
