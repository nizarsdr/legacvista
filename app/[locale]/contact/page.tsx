import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page/PageHeader";
import { EnquiryPanel } from "@/components/property/EnquiryPanel";
import { getDictionary } from "@/content/dictionaries";
import { contactPage as C } from "@/content/pages/contact";
import { site } from "@/content/site";
import { isLocale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: C.title[locale], description: C.intro[locale], alternates: alternates(locale, "/contact") };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const rows: [string, React.ReactNode][] = [
    [C.email[locale], <a key="e" href={`mailto:${site.contact.email}`} className="link-wipe">{site.contact.email}</a>],
    [C.phone[locale], C.phoneValue],
    [C.whatsapp[locale], <a key="w" href={site.contact.whatsapp} className="link-wipe" rel="noopener" target="_blank">{C.whatsappCta[locale]}</a>],
    [C.hours[locale], C.hoursValue[locale]],
  ];

  return (
    <>
      <PageHeader title={C.title[locale]} intro={C.intro[locale]} />
      <div className="frame grid-12 gap-y-16 pb-24 pt-16 md:pb-32 md:pt-20">
        <div className="col-span-4 md:col-span-6 lg:col-span-5">
          <dl className="border-t border-rule">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-rule py-4">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="label mt-14 text-muted">{C.offices[locale]}</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-8 border-t border-rule pt-5">
            {site.offices.map((o) => (
              <address key={o.id} className="not-italic">
                <span className="block text-lead">{o.city}</span>
                {[o.entity, ...o.address].map((line) => (
                  <span key={line} className="mt-1 block text-small text-muted">{line}</span>
                ))}
              </address>
            ))}
          </div>
          <p className="mt-6 text-small text-muted">{C.byAppointment[locale]}</p>
        </div>

        <div className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-7">
          <div className="bg-white p-6 md:p-10">
            <EnquiryPanel
              locale={locale}
              t={t.property.enquiry}
              heading={C.formTitle[locale]}
              intro={C.discretion[locale]}
              subject={{ label: t.contactForm.interest, options: t.contactForm.interests }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
