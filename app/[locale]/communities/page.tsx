import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page/PageHeader";
import { communities } from "@/content/communities";
import { getDictionary } from "@/content/dictionaries";
import { communitiesPage as C } from "@/content/pages/communities";
import { plate } from "@/content/plates";
import { href, isLocale } from "@/lib/i18n";
import { listings } from "@/lib/listings";
import { alternates } from "@/lib/seo";
import type { EmirateId } from "@/lib/types";

export async function generateMetadata({ params }: PageProps<"/[locale]/communities">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: C.title[locale], description: C.intro[locale], alternates: alternates(locale, "/communities") };
}

export default async function CommunitiesPage({ params }: PageProps<"/[locale]/communities">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const emirates: EmirateId[] = ["dubai", "abu-dhabi", "rak"];

  return (
    <>
      <PageHeader title={C.title[locale]} intro={C.intro[locale]} />
      <div className="frame pb-24 pt-16 md:pb-32 md:pt-20">
        {emirates.map((e) => (
          <section key={e} aria-labelledby={`e-${e}`} className="mt-16 first:mt-0">
            <h2 id={`e-${e}`} className="label text-muted">{t.emirates[e]}</h2>
            <ul className="mt-4 border-t border-rule">
              {communities
                .filter((c) => c.emirate === e)
                .map((c) => {
                  const here = listings.filter((p) => p.community === c.slug);
                  const n = here.length;
                  const img = here[0] ? plate(here[0].plates.main) : null;
                  return (
                    <li key={c.slug} id={c.slug} className="grid-12 scroll-mt-24 gap-y-5 border-b border-rule py-8 md:py-10">
                      <div className="col-span-4 md:col-span-3">
                        {img ? (
                          <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                            <Image src={img.src} alt="" fill sizes="(min-width: 48rem) 25vw, 100vw" placeholder="blur" blurDataURL={img.blurDataURL} className="object-cover" />
                          </div>
                        ) : (
                          <div aria-hidden="true" className="aspect-[4/3] bg-white" />
                        )}
                      </div>
                      <div className="col-span-4 md:col-span-6 md:col-start-5">
                        <h3 className="display text-display-m">{c.name[locale]}</h3>
                        <p className="mt-4 max-w-[60ch] text-muted">{C.about[c.slug]?.[locale] ?? c.line[locale]}</p>
                      </div>
                      <div className="col-span-4 text-small md:col-span-3 md:col-start-10 md:text-end">
                        <p className="text-muted">{n === 0 ? C.none[locale] : n === 1 ? C.one[locale] : C.count[locale].replace("{n}", String(n))}</p>
                        <Link
                          href={n ? href(locale, `/collection?community=${c.slug}`) : href(locale, "/contact")}
                          className="link-wipe mt-3 inline-block"
                        >
                          {n ? C.view[locale] : C.enquire[locale]} →
                        </Link>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
