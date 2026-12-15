import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page/PageHeader";
import { getDictionary } from "@/content/dictionaries";
import { about } from "@/content/pages/about";
import { site } from "@/content/site";
import { href, isLocale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: about.title[locale], description: about.intro[locale], alternates: alternates(locale, "/about") };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const f = t.footer;

  return (
    <>
      <PageHeader title={about.title[locale]} intro={about.intro[locale]} />

      <section aria-labelledby="a-story" className="frame py-20 md:py-28">
        <div className="grid-12 gap-y-6">
          <h2 id="a-story" className="label col-span-4 text-muted md:col-span-3">{about.story.label[locale]}</h2>
          <div className="col-span-4 grid max-w-[62ch] gap-5 text-lead md:col-span-8 md:col-start-5">
            {about.story.paragraphs[locale].map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="a-how" className="bg-white py-20 md:py-28">
        <div className="frame">
          <h2 id="a-how" className="display text-display-m">{about.principles.label[locale]}</h2>
          <ul className="grid-12 mt-12 gap-y-10">
            {about.principles.items.map((p) => (
              <li key={p.title.en} className="col-span-4 border-t border-rule pt-6">
                <h3 className="text-lead">{p.title[locale]}</h3>
                <p className="mt-3 max-w-[40ch] text-muted">{p.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="a-team" className="frame py-20 md:py-28">
        <h2 id="a-team" className="display text-display-m">{about.team.label[locale]}</h2>
        <p className="mt-4 max-w-[56ch] text-muted">{about.team.note[locale]}</p>
        <ul className="grid-12 mt-12 gap-y-10">
          {about.team.members.map((m, i) => (
            <li key={i} className="col-span-2 md:col-span-3">
              {/* PLACEHOLDER: portrait photograph */}
              <div aria-hidden="true" className="aspect-[4/5] bg-mist outline outline-1 -outline-offset-1 outline-[var(--color-rule)]" />
              <p className="mt-4">{m.name}</p>
              <p className="mt-1 text-small text-muted">{m.role[locale]}</p>
              {m.brn && <p className="mt-1 text-small text-muted">{about.team.brn[locale]} {m.brn}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="a-group" className="bg-white py-20 md:py-28">
        <div className="frame grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-6">
            <h2 id="a-group" className="display text-display-m">{about.group.label[locale]}</h2>
            <p className="mt-6 max-w-[56ch] text-lead text-muted">{about.group.body[locale]}</p>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8">
            <h2 className="label text-muted">{about.regulatory.label[locale]}</h2>
            <dl className="mt-4 border-t border-rule text-small">
              {(
                [
                  [f.brokerageLicence, site.regulatory.brokerageLicence],
                  [f.reraOrn, site.regulatory.reraOrn],
                  [f.tradeLicence, site.regulatory.tradeLicence],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 gap-4 border-b border-rule py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <Link href={href(locale, "/legal#imprint")} className="link-wipe mt-6 inline-block text-small">{f.imprint} →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
