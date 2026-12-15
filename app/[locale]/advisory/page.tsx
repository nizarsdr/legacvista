import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page/PageHeader";
import { getDictionary } from "@/content/dictionaries";
import { advisory } from "@/content/pages/advisory";
import { href, isLocale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/advisory">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: advisory.title[locale], description: advisory.intro[locale], alternates: alternates(locale, "/advisory") };
}

export default async function AdvisoryPage({ params }: PageProps<"/[locale]/advisory">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const pr = advisory.process;

  return (
    <>
      <PageHeader title={advisory.title[locale]} intro={advisory.intro[locale]} />

      <div className="frame py-20 md:py-28">
        {advisory.services.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`s-${s.id}`} className="grid-12 scroll-mt-24 gap-y-6 border-t border-rule py-10 md:py-14">
            <div className="col-span-4 md:col-span-5">
              <h2 id={`s-${s.id}`} className="display text-display-m">{s.title[locale]}</h2>
              <p className="mt-4 max-w-[40ch] text-lead text-muted">{s.summary[locale]}</p>
            </div>
            <ul className="col-span-4 md:col-span-6 md:col-start-7">
              {s.points[locale].map((pt) => (
                <li key={pt} className="border-b border-rule py-3">{pt}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section aria-labelledby="process" className="bg-white py-20 md:py-28">
        <div className="frame">
          <h2 id="process" className="display max-w-[24ch] text-display-m">{pr.label[locale]}</h2>
          <p className="mt-5 max-w-[60ch] text-lead text-muted">{pr.intro[locale]}</p>
          <ol className="mt-12 grid gap-y-0 border-t border-rule">
            {pr.steps.map((st, i) => (
              <li key={st.title.en} className="grid-12 gap-y-2 border-b border-rule py-6">
                <span className="col-span-1 text-muted">{i + 1}</span>
                <h3 className="col-span-3 text-lead md:col-span-3">{st.title[locale]}</h3>
                <p className="col-span-4 max-w-[60ch] text-muted md:col-span-7 md:col-start-6">{st.body[locale]}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-[72ch] text-small text-muted">{pr.note[locale]}</p>
        </div>
      </section>

      <section aria-labelledby="fees" className="frame grid-12 gap-y-6 py-20 md:py-28">
        <h2 id="fees" className="display col-span-4 text-display-m md:col-span-5">{advisory.fees.label[locale]}</h2>
        <div className="col-span-4 md:col-span-6 md:col-start-7">
          <p className="max-w-[56ch] text-lead text-muted">{advisory.fees.body[locale]}</p>
          <Link href={href(locale, "/contact")} className="btn-line mt-8">{t.home.hero.secondary}</Link>
        </div>
      </section>
    </>
  );
}
