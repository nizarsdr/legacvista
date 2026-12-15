import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries/en";
import { plate } from "@/content/plates";
import { href, type Locale } from "@/lib/i18n";
import { refToSlug } from "@/lib/listings";
import { view } from "@/lib/listingView";
import type { Property } from "@/lib/types";

/**
 * Listing card for the home page and the gallery view: photograph, community,
 * title, rooms and area, price, and the advertising permit (COMPLIANCE: every
 * advertised listing carries its permit number).
 */
export function PropertyCard({ p, locale, L, sizes = "(min-width: 48rem) 33vw, 100vw", level = 3 }: { p: Property; locale: Locale; L: Dictionary["listing"]; sizes?: string; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  const v = view(p, L, locale);
  const img = plate(p.plates.main);
  const rooms = p.bedrooms === null ? v.type : `${v.type} · ${p.bedrooms === 0 ? L.studio : `${p.bedrooms} ${L.bedrooms.toLowerCase()}`}`;
  return (
    <Link href={href(locale, `/property/${refToSlug(p.ref)}`)} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        <Image src={img.src} alt={p.title[locale]} fill sizes={sizes} placeholder="blur" blurDataURL={img.blurDataURL} className="object-cover transition-opacity duration-300 group-hover:opacity-90" />
      </div>
      <p className="mt-4 text-small text-muted">{v.community}</p>
      <H className="mt-1 text-lead group-hover:underline group-hover:underline-offset-4 group-hover:decoration-1">{p.title[locale]}</H>
      <p className="mt-2 text-small text-muted">
        {rooms} · <bdi lang="en">{v.sqft}</bdi>
      </p>
      <p className="mt-3 text-body tabular-nums"><bdi lang="en">{v.price}</bdi></p>
      <p className="mt-1 text-[0.75rem] text-muted">
        {L.permit}: <bdi lang="en">{p.permit.number}</bdi>
      </p>
    </Link>
  );
}
