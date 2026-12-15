import type { Localized } from "@/lib/types";

/**
 * About page copy.
 * PLACEHOLDER: team names, titles and broker registration numbers.
 *
 */
export const about = {
  title: { en: "About LegaC Vista Properties" } as Localized,
  intro: {
    en: "A real estate brokerage for residences and select commercial property in Dubai, Abu Dhabi and Ras Al Khaimah. Run with Swiss management and part of the LegaC group.",
  } as Localized,

  story: {
    label: { en: "Who we are" } as Localized,
    paragraphs: {
      en: [
        "LegaC Vista Properties was set up to give buyers and owners in the UAE the kind of service they expect from a private bank: one advisor, a clear account of the facts, and discretion.",
        "We keep our list of properties short. Before a property is published we check its title, its advertising permit, its service charges and, for off-plan units, the project's registration. Each listing then sets out what a buyer needs to compare it: the floor, the orientation, the view, the area and the costs of owning it.",
        "Our clients are residents of the UAE and buyers from abroad, many of them in Switzerland and the rest of Europe. We work in English and Arabic, and can arrange meetings in German and French.",
      ],
    } as Record<"en", string[]>,
  },

  principles: {
    label: { en: "How we work" } as Localized,
    items: [
      {
        title: { en: "One advisor" },
        body: {
          en: "Each client deals with one named advisor, from the first conversation to the transfer of title.",
        },
      },
      {
        title: { en: "Verified listings" },
        body: {
          en: "Every listing carries its advertising permit. Figures are checked before publication and confirmed again before any commitment.",
        },
      },
      {
        title: { en: "Independent counsel" },
        body: {
          en: "We are brokers, not lawyers or tax advisors. Legal, tax and financing questions go to independent professionals, whom we can introduce.",
        },
      },
    ] as { title: Localized; body: Localized }[],
  },

  group: {
    label: { en: "The LegaC group" } as Localized,
    body: {
      en: "LegaC Capital AG, Zug, is the parent company of the LegaC group. LegaC Vista Properties operates in the UAE through LegaC LLC, Dubai. The brokerage is separate from the investment activities of LegaC Capital AG: nothing on this site is an investment offer or a recommendation.",
    } as Localized,
  },

  team: {
    label: { en: "Team" } as Localized,
    note: {
      en: "Brokers are registered with the Real Estate Regulatory Agency. Registration numbers are shown with each name.",
    } as Localized,
    brn: { en: "BRN" } as Localized,
    members: [
      { name: "[Name — placeholder]", role: { en: "Managing Director, Dubai" }, brn: "[BRN — placeholder]" },
      { name: "[Name — placeholder]", role: { en: "Senior Advisor, Residential" }, brn: "[BRN — placeholder]" },
      { name: "[Name — placeholder]", role: { en: "Advisor, Off-plan and Commercial" }, brn: "[BRN — placeholder]" },
      { name: "[Name — placeholder]", role: { en: "Client Relations, Zug" }, brn: null },
    ] as { name: string; role: Localized; brn: string | null }[],
  },

  regulatory: {
    label: { en: "Regulatory information" } as Localized,
  },
};
