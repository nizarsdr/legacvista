import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page/PageHeader";
import { getDictionary } from "@/content/dictionaries";
import { articles } from "@/content/journal";
import { formatDate } from "@/lib/format";
import { href, isLocale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/journal">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return { title: t.journal.title, description: t.journal.intro, alternates: alternates(locale, "/journal") };
}

export default async function JournalPage({ params }: PageProps<"/[locale]/journal">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);

  return (
    <>
      <PageHeader title={t.journal.title} intro={t.journal.intro} />
      <ul className="frame pb-24 pt-16 md:pb-32 md:pt-20">
        {articles.map((a) => (
          <li key={a.slug} className="border-t border-rule last:border-b">
            <Link href={href(locale, `/journal/${a.slug}`)} className="group grid-12 gap-y-3 py-8 md:py-10">
              <p className="col-span-4 text-small text-muted md:col-span-3">
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                <span className="block">{t.journal.minutes.replace("{n}", String(a.minutes))}</span>
              </p>
              <div className="col-span-4 md:col-span-8 md:col-start-5">
                <h2 className="display text-display-m group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[0.15em]">{a.title[locale]}</h2>
                <p className="mt-4 max-w-[60ch] text-muted">{a.excerpt[locale]}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
