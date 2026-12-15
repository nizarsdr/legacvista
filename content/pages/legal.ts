import type { LocalizedBlocks } from "./blocks";
import type { Localized } from "@/lib/types";

/**
 * Legal texts. PLACEHOLDER: drafted as a structure for counsel. Every section
 * must be reviewed and completed by UAE and Swiss counsel before launch.
 * Bracketed values are placeholders and stay visible until replaced.
 */
export const legal = {
  title: { en: "Legal" } as Localized,
  intro: {
    en: "Company information, privacy, terms of use and cookies. Draft texts, to be finalised by counsel.",
  } as Localized,
  updated: { en: "Last updated: [date — placeholder]" } as Localized,

  sections: [
    {
      id: "imprint",
      title: { en: "Imprint" },
      body: {
        en: [
          { p: "LegaC Vista Properties is operated by LegaC LLC, Dubai, United Arab Emirates. [Legal form — placeholder]" },
          { p: "Registered office: [Office address — placeholder], Dubai, United Arab Emirates." },
          { p: "Trade licence: [DED / DLD trade licence no. — placeholder]. Brokerage licence: [Brokerage licence no. — placeholder]. RERA office registration number (ORN): [RERA ORN — placeholder]." },
          { p: "Responsible for the content of this site: [Name, title — placeholder]." },
          { p: "LegaC Capital AG, Zug, Switzerland, is the parent company of the LegaC group. Its investment activities are separate from the brokerage activity described on this site." },
        ],
      } as LocalizedBlocks,
    },
    {
      id: "privacy",
      title: { en: "Privacy" },
      body: {
        en: [
          { p: "We collect personal data only when you write to us: through a form on this site, by email or by WhatsApp. We use it to answer your enquiry and, if you become a client, to provide our services." },
          { h3: "What we collect" },
          { ul: ["Your name and email address", "Your telephone number, if you give it", "The content of your message and the property it concerns"] },
          { h3: "Who processes it" },
          { p: "Forms on this site are delivered by [Form provider — placeholder], acting as our processor. Your enquiry is shared only with the advisor responsible for it. We do not sell personal data and do not use it for advertising." },
          { h3: "How long we keep it" },
          { p: "[Retention period — placeholder, to be set by counsel]." },
          { h3: "Your rights" },
          { p: "You may ask to see, correct or delete the data we hold about you, by writing to [privacy contact — placeholder]. This notice is to be aligned by counsel with the UAE Personal Data Protection Law and the Swiss Federal Act on Data Protection." },
        ],
      } as LocalizedBlocks,
    },
    {
      id: "terms",
      title: { en: "Terms of use" },
      body: {
        en: [
          { p: "The information on this site is for general purposes only. It is not an offer, and it is not legal, tax or financial advice." },
          { p: "Property details, including areas, prices, service charges and completion dates, are indicative and subject to verification. They do not form part of any contract. Plans and drawings are schematic. Images may be illustrations." },
          { p: "Nothing on this site is an offer of, or a recommendation to buy, any investment product. LegaC Vista Properties does not make forecasts of prices, rents or returns." },
          { p: "The content of this site is protected by copyright. [Governing law and jurisdiction — placeholder, to be set by counsel]." },
        ],
      } as LocalizedBlocks,
    },
    {
      id: "cookies",
      title: { en: "Cookies" },
      body: {
        en: [
          { p: "This site does not set cookies. We do not use analytics, advertising or tracking." },
          { p: "If this changes, this section will be updated and your consent will be asked first." },
        ],
      } as LocalizedBlocks,
    },
  ] as { id: string; title: Localized; body: LocalizedBlocks }[],
};
