import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/page/Prose";
import { getDictionary } from "@/content/dictionaries";
import { articles, getArticle } from "@/content/journal";
import { formatDate } from "@/lib/format";
import { href, isLocale, locales } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/journal/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = getArticle(slug);
  if (!isLocale(locale) || !a) return {};
  return { title: a.title[locale], description: a.excerpt[locale], alternates: alternates(locale, `/journal/${a.slug}`) };
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/journal/[slug]">) {
  const { locale, slug } = await params;
  const a = getArticle(slug);
  if (!isLocale(locale) || !a) notFound();
  const t = await getDictionary(locale);
  const others = articles.filter((o) => o.slug !== a.slug);

  return (
    <article className="frame pb-24 pt-14 md:pb-32 md:pt-24">
      <div className="grid-12 gap-y-10">
        <header className="col-span-4 md:col-span-10 lg:col-span-8 lg:col-start-3">
          <Link href={href(locale, "/journal")} className="link-wipe text-small text-muted">← {t.journal.back}</Link>
          <h1 className="display mt-8 text-display-l">{a.title[locale]}</h1>
          <p className="mt-6 text-small text-muted">
            <time dateTime={a.date}>{formatDate(a.date)}</time> · {t.journal.minutes.replace("{n}", String(a.minutes))}
          </p>
          <p className="mt-8 max-w-[56ch] text-lead">{a.excerpt[locale]}</p>
        </header>
        <div className="col-span-4 border-t border-rule pt-10 md:col-span-10 lg:col-span-8 lg:col-start-3">
          <Prose blocks={a.body[locale]} className="text-[1.0625rem] leading-[1.7]" />
          <p className="mt-12 max-w-[40rem] border-t border-rule pt-5 text-small text-muted">{t.journal.disclaimer}</p>
        </div>
      </div>

      <nav aria-labelledby="more" className="mt-24 border-t border-rule pt-8">
        <h2 id="more" className="label text-muted">{t.journal.more}</h2>
        <ul className="grid-12 mt-6 gap-y-8">
          {others.map((o) => (
            <li key={o.slug} className="col-span-4 md:col-span-6">
              <Link href={href(locale, `/journal/${o.slug}`)} className="group block">
                <p className="text-small text-muted"><time dateTime={o.date}>{formatDate(o.date)}</time></p>
                <p className="mt-2 text-lead group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{o.title[locale]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
