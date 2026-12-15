import type { Localized } from "@/lib/types";

/**
 * Advisory page copy, also used for the services strip on the home page.
 * The buying outline is general information and must be checked by UAE
 * counsel before launch (TO BE VERIFIED WITH COUNSEL). No fee figures are
 * published.
 */
export const advisory = {
  title: { en: "Advisory" } as Localized,
  intro: {
    en: "We act for buyers and for sellers of residential and commercial property in Dubai, Abu Dhabi and Ras Al Khaimah.",
  } as Localized,

  services: [
    {
      id: "buying",
      title: { en: "Buying" },
      summary: {
        en: "A search shaped around your brief, with each property checked before you see it.",
      },
      points: {
        en: [
          "A written brief: budget, communities, timing, use",
          "A shortlist from our listings and the wider market",
          "Viewings in person or by video",
          "Checks on title, service charges and the developer's records",
          "Negotiation, and coordination through to transfer",
        ],
      },
    },
    {
      id: "selling",
      title: { en: "Selling" },
      summary: {
        en: "A measured sale: an accurate description, a realistic price and a small number of qualified buyers.",
      },
      points: {
        en: [
          "A price opinion based on recorded transactions",
          "Photography, plans and a full data sheet",
          "The advertising permit, obtained before marketing",
          "Viewings by appointment, with buyers qualified in advance",
          "Offers, the memorandum of understanding and the transfer",
        ],
      },
    },
    {
      id: "off-plan",
      title: { en: "Off-plan" },
      summary: {
        en: "Selected new projects, reviewed for the developer's record, the payment plan and the escrow arrangements.",
      },
      points: {
        en: [
          "A short list of projects we have reviewed",
          "The project's registration and escrow account",
          "Payment plans and handover terms, compared",
          "Reservation and the sale and purchase agreement",
          "Follow-up through construction and handover",
        ],
      },
    },
  ] as { id: string; title: Localized; summary: Localized; points: Record<"en", string[]> }[],

  process: {
    label: { en: "Buying a ready property in Dubai" } as Localized,
    intro: {
      en: "An outline of a typical purchase of a ready, freehold property from a private seller. Steps differ for off-plan purchases, mortgaged properties and the other emirates.",
    } as Localized,
    steps: [
      {
        title: { en: "Brief" },
        body: {
          en: "We agree your requirements and timing. If you plan to borrow, a mortgage pre-approval comes first.",
        },
      },
      {
        title: { en: "Viewings" },
        body: {
          en: "You view a shortlist. We check the title deed, the advertising permit and the service charge history of the properties you consider.",
        },
      },
      {
        title: { en: "Offer and MOU" },
        body: {
          en: "Once a price is agreed, buyer and seller sign a memorandum of understanding (Form F) setting out the terms. The buyer pays a security deposit, usually held by the brokerage.",
        },
      },
      {
        title: { en: "No objection certificate" },
        body: {
          en: "The seller applies to the developer for a no objection certificate, which confirms that service charges are paid and the property can be transferred.",
        },
      },
      {
        title: { en: "Transfer" },
        body: {
          en: "Buyer and seller, or their representatives, meet at a Dubai Land Department trustee office. The price and the transfer fees are paid, and a new title deed is issued in the buyer's name.",
        },
      },
    ] as { title: Localized; body: Localized }[],
    note: {
      en: "Foreign nationals may own freehold property in designated areas of Dubai. This outline is general information and is not legal advice; we recommend independent legal counsel for every purchase.",
    } as Localized,
  },

  fees: {
    label: { en: "Fees" } as Localized,
    body: {
      en: "Our commission is agreed in writing before any work begins. Government and registration fees are set by the authorities of each emirate; we set them out for each transaction in advance.",
    } as Localized,
  },
};
