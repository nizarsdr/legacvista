import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PropertyCard } from "@/components/listings/PropertyCard";
import { communities, communityBySlug } from "@/content/communities";
import { getDictionary } from "@/content/dictionaries";
import { landmarks } from "@/content/landmarks";
import { communitiesPage as C, profiles } from "@/content/pages/communities";
import { plate } from "@/content/plates";
import { distanceKm } from "@/lib/geo";
import { href, isLocale, locales } from "@/lib/i18n";
import { listings } from "@/lib/listings";
import { alternates } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) => communities.filter((c) => profiles[c.slug]).map((c) => ({ locale, slug: c.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/communities/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = communityBySlug(slug);
  const pr = profiles[slug];
  if (!isLocale(locale) || !c || !pr) return {};
  return { title: c.name[locale], description: pr.standfirst, alternates: alternates(locale, `/communities/${slug}`) };
}

/** One community: what it is like to live there, at a glance, distances, and current listings. */
export default async function CommunityPage({ params }: PageProps<"/[locale]/communities/[slug]">) {
  const { locale, slug } = await params;
  const c = communityBySlug(slug);
  const pr = profiles[slug];
  if (!isLocale(locale) || !c || !pr) notFound();
  const t = await getDictionary(locale);
  const img = plate(pr.image);
  const name = c.name[locale];
  const here = listings.filter((p) => p.community === slug);
  const near = landmarks
    .map((l) => ({ ...l, km: distanceKm(c.coords, l.coords) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 4);
  const others = communities.filter((o) => o.slug !== slug && profiles[o.slug]).slice(0, 3);
  const facts = (Object.keys(C.factLabels) as (keyof typeof C.factLabels)[]).map((k) => [C.factLabels[k], pr.facts[k]] as const);

  return (
    <article>
      {/* Image with the name and standfirst */}
      <header className="relative isolate overflow-hidden bg-navy text-white">
        <Image src={img.src} alt="" fill priority sizes="100vw" placeholder="blur" blurDataURL={img.blurDataURL} className="-z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/45" />
        <div className="frame flex min-h-[28rem] flex-col justify-end pb-12 pt-24 md:min-h-[min(70svh,46rem)] md:pb-16">
          <Link href={href(locale, "/communities")} className="link-wipe text-small text-white/80">← {C.back}</Link>
          <p className="label mt-8 text-white/80">{t.emirates[c.emirate]}</p>
          <h1 className="display mt-3 text-display-xl">{name}</h1>
          <p className="mt-5 max-w-[44ch] text-lead text-white/90">{pr.standfirst}</p>
        </div>
      </header>

      {/* The piece, with facts alongside */}
      <div className="frame grid-12 gap-y-14 py-20 md:py-28">
        <div className="col-span-4 grid max-w-[62ch] content-start gap-6 text-[1.1875rem] leading-[1.7] md:col-span-7">
          {pr.body.map((p) => <p key={p}>{p}</p>)}
        </div>
        <aside className="col-span-4 md:col-span-4 md:col-start-9">
          <dl className="border-t border-rule">
            {facts.map(([k, v]) => (
              <div key={k} className="border-b border-rule py-4">
                <dt className="label text-muted">{k}</dt>
                <dd className="mt-1.5">{v}</dd>
              </div>
            ))}
          </dl>
          <h2 className="label mt-10 text-muted">{C.distancesTitle}</h2>
          <ul className="mt-3 border-t border-rule text-small">
            {near.map((l) => (
              <li key={l.id} className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                <span>{l.name[locale]}</span>
                <span className="tabular-nums text-muted">{Math.round(l.km)} km</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-small text-muted">{C.distancesNote}</p>
        </aside>
      </div>

      {/* Listings */}
      <section aria-labelledby="c-listings" className="bg-white py-20 md:py-28">
        <div className="frame">
          <h2 id="c-listings" className="display text-display-m">{C.listingsTitle.replace("{name}", name)}</h2>
          {here.length ? (
            <ul className="grid-12 mt-12 gap-y-14">
              {here.map((p) => (
                <li key={p.ref} className="col-span-4">
                  <PropertyCard p={p} locale={locale} L={t.listing} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-[52ch] text-lead text-muted">{C.none}</p>
          )}
          <Link href={href(locale, "/contact")} className="btn-line mt-12">{C.enquire.replace("{name}", name)}</Link>
        </div>
      </section>

      {/* Other communities */}
      <nav aria-labelledby="c-others" className="frame py-20 md:py-28">
        <h2 id="c-others" className="label text-muted">{C.others}</h2>
        <ul className="grid-12 mt-6 gap-y-10">
          {others.map((o) => {
            const op = profiles[o.slug]!;
            const oi = plate(op.image);
            return (
              <li key={o.slug} className="col-span-4">
                <Link href={href(locale, `/communities/${o.slug}`)} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden bg-navy">
                    <Image src={oi.src} alt="" fill sizes="(min-width: 48rem) 33vw, 100vw" placeholder="blur" blurDataURL={oi.blurDataURL} className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                  </div>
                  <p className="mt-4 text-small text-muted">{t.emirates[o.emirate]}</p>
                  <p className="mt-1 text-lead group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{o.name[locale]}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </article>
  );
}
