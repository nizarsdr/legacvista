import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page/PageHeader";
import { Prose } from "@/components/page/Prose";
import { legal } from "@/content/pages/legal";
import { isLocale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/legal">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  // Draft text: kept out of search results until counsel has approved it.
  return { title: legal.title[locale], alternates: alternates(locale, "/legal"), robots: { index: false } };
}

export default async function LegalPage({ params }: PageProps<"/[locale]/legal">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <PageHeader title={legal.title[locale]} intro={legal.intro[locale]} />
      <div className="frame grid-12 gap-y-10 pb-24 pt-16 md:pb-32 md:pt-20">
        <nav aria-label={legal.title[locale]} className="col-span-4 md:col-span-3">
          <ul className="space-y-2 text-small md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            {legal.sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="link-wipe">{s.title[locale]}</a></li>
            ))}
          </ul>
        </nav>
        <div className="col-span-4 md:col-span-8 md:col-start-5">
          {legal.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 border-t border-rule pb-14 pt-8">
              <h2 id={`${s.id}-h`} className="display text-display-m">{s.title[locale]}</h2>
              <Prose blocks={s.body[locale]} className="mt-6" />
            </section>
          ))}
          <p className="text-small text-muted">{legal.updated[locale]}</p>
        </div>
      </div>
    </>
  );
}
