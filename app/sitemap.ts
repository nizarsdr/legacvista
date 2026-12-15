import type { MetadataRoute } from "next";
import { communities } from "@/content/communities";
import { articles } from "@/content/journal";
import { site } from "@/content/site";
import { locales } from "@/lib/i18n";
import { listings, refToSlug } from "@/lib/listings";

/** Every public page, per locale. The legal page (draft) and the design system page are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/collection",
    "/communities",
    "/advisory",
    "/about",
    "/journal",
    "/contact",
    ...listings.map((p) => `/property/${refToSlug(p.ref)}`),
    ...communities.map((c) => `/communities/${c.slug}`),
    ...articles.map((a) => `/journal/${a.slug}`),
  ];
  return locales.flatMap((l) => paths.map((p) => ({ url: `${site.url}/${l}${p}` })));
}
