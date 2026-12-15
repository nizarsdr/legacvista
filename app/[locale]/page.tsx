import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PropertyCard } from "@/components/listings/PropertyCard";
import { communities } from "@/content/communities";
import { getDictionary } from "@/content/dictionaries";
import { articles } from "@/content/journal";
import { advisory } from "@/content/pages/advisory";
import { profiles } from "@/content/pages/communities";
import { plate } from "@/content/plates";
import { site } from "@/content/site";
import { formatDate } from "@/lib/format";
import { href, isLocale } from "@/lib/i18n";
import { featured, listings } from "@/lib/listings";
import type { EmirateId } from "@/lib/types";

/** Section heading used on the home page: small label, title, optional link at the end. */
function Head({ label, title, link, id }: { label: string; title: string; id: string; link?: { href: string; text: string } }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div>
        <p className="label text-muted">{label}</p>
        <h2 id={id} className="display mt-3 text-display-m">{title}</h2>
      </div>
      {link && (
        <Link href={link.href} className="link-wipe text-small">
          {link.text} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const h = t.home;
  const hero = plate("hero-downtown");
  const shown = [...featured, ...listings.filter((p) => !p.featured)].slice(0, 6);
  const emirates: EmirateId[] = ["dubai", "abu-dhabi", "rak"];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image src={hero.src} alt="" fill priority sizes="100vw" placeholder="blur" blurDataURL={hero.blurDataURL} className="-z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/40" />
        <div className="frame flex min-h-[34rem] flex-col justify-end pb-14 pt-24 md:min-h-[min(78svh,52rem)] md:pb-20">
          <h1 className="display max-w-[18ch] text-display-xl">{h.hero.headline}</h1>
          <p className="mt-6 max-w-[52ch] text-lead text-white/85">{h.hero.intro}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={href(locale, "/collection")} className="btn-line border-white bg-white text-navy hover:!bg-transparent hover:!text-white">
              {h.hero.primary}
            </Link>
            <Link href={href(locale, "/contact")} className="btn-line">
              {h.hero.secondary}
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="h-intro" className="frame py-20 md:py-28">
        <div className="grid-12 gap-y-6">
          <p className="label col-span-4 text-muted md:col-span-3">{h.intro.label}</p>
          <div className="col-span-4 md:col-span-8 md:col-start-5">
            <h2 id="h-intro" className="display text-display-m">{h.intro.title}</h2>
            <p className="mt-6 max-w-[60ch] text-lead text-muted">{h.intro.body}</p>
            <Link href={href(locale, "/about")} className="link-wipe mt-8 inline-block text-small">
              {h.intro.link} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured properties */}
      <section aria-labelledby="h-featured" className="bg-white py-20 md:py-28">
        <div className="frame">
          <Head id="h-featured" label={h.featured.label} title={h.featured.title} link={{ href: href(locale, "/collection"), text: h.featured.viewAll }} />
          <ul className="grid-12 mt-12 gap-y-14">
            {shown.map((p) => (
              <li key={p.ref} className="col-span-4">
                <PropertyCard p={p} locale={locale} L={t.listing} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="h-services" className="frame py-20 md:py-28">
        <Head id="h-services" label={h.services.label} title={h.services.title} link={{ href: href(locale, "/advisory"), text: h.services.link }} />
        <ul className="grid-12 mt-12 gap-y-10">
          {advisory.services.map((s) => (
            <li key={s.id} className="col-span-4 border-t border-rule pt-6">
              <h3 className="text-lead">{s.title[locale]}</h3>
              <p className="mt-3 max-w-[40ch] text-body text-muted">{s.summary[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Communities: one per emirate */}
      <section aria-labelledby="h-communities" className="bg-white py-20 md:py-28">
        <div className="frame">
          <Head id="h-communities" label={h.communities.label} title={h.communities.title} link={{ href: href(locale, "/communities"), text: h.communities.link }} />
          <ul className="grid-12 mt-12 gap-y-12">
            {emirates.map((e) => {
              const c = communities.find((x) => x.emirate === e && profiles[x.slug])!;
              const pr = profiles[c.slug]!;
              const img = plate(pr.image);
              return (
                <li key={c.slug} className="col-span-4">
                  <Link href={href(locale, `/communities/${c.slug}`)} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-navy">
                      <Image src={img.src} alt="" fill sizes="(min-width: 48rem) 33vw, 100vw" placeholder="blur" blurDataURL={img.blurDataURL} className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                    </div>
                    <p className="mt-4 text-small text-muted">{t.emirates[e]}</p>
                    <h3 className="mt-1 text-lead group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{c.name[locale]}</h3>
                    <p className="mt-2 max-w-[40ch] text-muted">{pr.standfirst}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Journal */}
      <section aria-labelledby="h-journal" className="frame py-20 md:py-28">
        <Head id="h-journal" label={h.journal.label} title={h.journal.title} link={{ href: href(locale, "/journal"), text: h.journal.all }} />
        <ul className="grid-12 mt-12 gap-y-10">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug} className="col-span-4">
              <Link href={href(locale, `/journal/${a.slug}`)} className="group block border-t border-rule pt-6">
                <p className="text-small text-muted">
                  <time dateTime={a.date}>{formatDate(a.date)}</time> · {t.journal.minutes.replace("{n}", String(a.minutes))}
                </p>
                <h3 className="mt-3 text-lead group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{a.title[locale]}</h3>
                <p className="mt-3 text-body text-muted">{a.excerpt[locale]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section aria-labelledby="h-contact" className="theme-dark border-b border-rule">
        <div className="frame grid-12 gap-y-8 py-20 md:py-24">
          <div className="col-span-4 md:col-span-7">
            <h2 id="h-contact" className="display text-display-m">{h.contact.title}</h2>
            <p className="mt-5 max-w-[52ch] text-lead text-white/80">{h.contact.body}</p>
          </div>
          <div className="col-span-4 flex flex-col items-start gap-5 md:col-span-4 md:col-start-9 md:self-end">
            <Link href={href(locale, "/contact")} className="btn-line">{h.contact.button}</Link>
            <a href={`mailto:${site.contact.email}`} className="link-wipe text-small">{site.contact.email}</a>
            <a href={site.contact.whatsapp} className="link-wipe text-small" rel="noopener" target="_blank">WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
