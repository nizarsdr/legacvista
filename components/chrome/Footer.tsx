import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/dictionaries/en";
import { href, type Locale } from "@/lib/i18n";
import { navItems } from "./navItems";

/**
 * Footer: logo, offices, contact, site links, legal links, the regulatory line
 * (placeholders in content/site.ts) and the disclaimer.
 */
export function Footer({ locale, t }: { locale: Locale; t: Pick<Dictionary, "footer" | "nav"> }) {
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark">
      <div className="frame py-16 md:py-20">
        <div className="grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-12 lg:col-span-3">
            <Logo className="text-white" />
          </div>

          <section className="col-span-4 md:col-span-6 lg:col-span-4" aria-labelledby="f-offices">
            <h2 id="f-offices" className="label mb-5 text-steel">{f.offices}</h2>
            <div className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-6">
              {site.offices.map((o) => (
                <address key={o.id} className="text-small not-italic text-white/80">
                  <span className="block text-white">{o.city}</span>
                  {[o.entity, ...o.address].map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </address>
              ))}
            </div>
            <p className="mt-6 text-small">
              <a href={`mailto:${site.contact.email}`} className="link-wipe">{site.contact.email}</a>
            </p>
          </section>

          <nav className="col-span-2 md:col-span-3 lg:col-span-2 lg:col-start-9" aria-labelledby="f-index">
            <h2 id="f-index" className="label mb-5 text-steel">{f.sitemap}</h2>
            <ul className="space-y-2 text-small">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link href={href(locale, item.path)} className="link-wipe">{t.nav[item.key]}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="col-span-2 md:col-span-3 lg:col-span-2" aria-labelledby="f-legal">
            <h2 id="f-legal" className="label mb-5 text-steel">{f.legal}</h2>
            <ul className="space-y-2 text-small">
              {(["imprint", "privacy", "terms", "cookies"] as const).map((k) => (
                <li key={k}>
                  <Link href={href(locale, `/legal#${k}`)} className="link-wipe">{f[k]}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <dl className="mt-14 grid-12 gap-y-4 border-t border-rule pt-6 text-small">
          {(
            [
              [f.brokerageLicence, site.regulatory.brokerageLicence],
              [f.reraOrn, site.regulatory.reraOrn],
              [f.tradeLicence, site.regulatory.tradeLicence],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="col-span-4">
              <dt className="text-steel">{k}</dt>
              <dd className="mt-1 text-white/80">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 max-w-[72ch] text-small text-white/70">{f.disclaimer}</p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-small text-white/80">
          <span>© {year} LegaC Vista Properties. {f.rights}</span>
          <a href={site.group.url} className="link-wipe" rel="noopener">{f.group}</a>
        </div>
      </div>
    </footer>
  );
}
