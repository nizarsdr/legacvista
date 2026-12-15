import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page/PageHeader";
import { communities } from "@/content/communities";
import { getDictionary } from "@/content/dictionaries";
import { communitiesPage as C, profiles } from "@/content/pages/communities";
import { plate } from "@/content/plates";
import { href, isLocale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";
import type { EmirateId } from "@/lib/types";

export async function generateMetadata({ params }: PageProps<"/[locale]/communities">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: C.title, description: C.intro, alternates: alternates(locale, "/communities") };
}

export default async function CommunitiesPage({ params }: PageProps<"/[locale]/communities">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const emirates: EmirateId[] = ["dubai", "abu-dhabi", "rak"];

  return (
    <>
      <PageHeader title={C.title} intro={C.intro} />
      <div className="frame pb-24 pt-16 md:pb-32 md:pt-20">
        {emirates.map((e) => (
          <section key={e} aria-labelledby={`e-${e}`} className="mt-20 first:mt-0">
            <h2 id={`e-${e}`} className="label border-t border-rule pt-4 text-muted">{t.emirates[e]}</h2>
            <ul className="grid-12 mt-8 gap-y-12">
              {communities
                .filter((c) => c.emirate === e)
                .map((c) => {
                  const pr = profiles[c.slug];
                  const img = pr ? plate(pr.image) : null;
                  return (
                    <li key={c.slug} id={c.slug} className="col-span-4 scroll-mt-24 md:col-span-6">
                      <Link href={href(locale, `/communities/${c.slug}`)} className="group block">
                        {img && (
                          <div className="relative aspect-[3/2] overflow-hidden bg-navy">
                            <Image src={img.src} alt="" fill sizes="(min-width: 48rem) 50vw, 100vw" placeholder="blur" blurDataURL={img.blurDataURL} className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                          </div>
                        )}
                        <h3 className="display mt-5 text-display-m">{c.name[locale]}</h3>
                        <p className="mt-2 max-w-[48ch] text-lead text-muted">{pr?.standfirst ?? c.line[locale]}</p>
                        <span className="link-wipe mt-4 inline-block text-small">{C.read} →</span>
                      </Link>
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
