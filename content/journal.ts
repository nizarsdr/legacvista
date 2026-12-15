import type { Block } from "@/content/pages/blocks";
import type { Localized } from "@/lib/types";

/**
 * Journal articles. General information for buyers and owners; no return
 * claims, no market forecasts. Facts on regulation are TO BE VERIFIED WITH
 * COUNSEL before launch.
 */
export type Article = {
  slug: string;
  date: string; // ISO date
  minutes: number;
  title: Localized;
  excerpt: Localized;
  body: Record<"en", Block[]>;
};

export const articles: Article[] = [
  {
    slug: "reading-a-listing",
    date: "2026-11-24",
    minutes: 4,
    title: { en: "Reading a listing: floor, orientation, view" },
    excerpt: {
      en: "In a city of towers, two apartments with the same floor area can be very different homes. What to look for beyond the price and the number of bedrooms.",
    },
    body: {
      en: [
        { p: "Most listings lead with the price, the number of bedrooms and the area. In a vertical city those figures are not enough to compare two properties. Three more details tell you how a home will be to live in: its floor, the direction its main windows face, and what they look at." },
        { h2: "Floor" },
        { p: "Higher floors usually mean more light, less street noise and a wider view, and they are priced accordingly. They also mean longer lift journeys and, in some towers, a separate lift bank. Ask for the floor number itself rather than a description such as \"high floor\", and for the number of floors in the building." },
        { h2: "Orientation" },
        { p: "In the UAE the sun is strong for most of the year. Rooms facing south and west receive the most direct sun in the afternoon, which affects comfort and cooling costs. North-facing rooms receive less direct sun and softer light. A good listing states which way the main windows face." },
        { h2: "View" },
        { p: "A sea or skyline view is valuable, but it is only as secure as the land in front of it. Ask what is planned on the plots between the property and the view. A view across an empty plot may not last." },
        { h2: "Area" },
        { p: "Developers usually quote a saleable area that includes balconies and a share of walls. The internal area you live in is smaller. Compare like with like, and ask for the plan." },
        { h2: "The advertising permit" },
        { p: "In Dubai, every property advertisement must carry a permit number issued by the Real Estate Regulatory Agency. The permit confirms that the listing is registered and that the broker is authorised to market it. If a listing has no permit number, ask why." },
      ],
    },
  },
  {
    slug: "off-plan-checks",
    date: "2026-10-30",
    minutes: 5,
    title: { en: "Off-plan purchases: what to check before you sign" },
    excerpt: {
      en: "Buying a property before it is built means relying on a developer, a contract and a payment plan. Five things to check first.",
    },
    body: {
      en: [
        { p: "An off-plan purchase is a purchase of a property that has not yet been completed. The buyer pays in instalments during construction and receives the property at handover. The arrangement can suit buyers who are not in a hurry, but it depends on documents and on a developer. These are the points we check with every client." },
        { h2: "1. The project's registration" },
        { p: "In Dubai, off-plan projects must be registered with the Real Estate Regulatory Agency before units can be sold. Ask for the project's registration details and check them." },
        { h2: "2. The escrow account" },
        { p: "Payments for an off-plan unit in Dubai should go into the project's escrow account, held at an approved bank, not to the developer directly. The account number is stated in the sale and purchase agreement. Pay only into that account." },
        { h2: "3. The developer's record" },
        { p: "Look at the developer's completed projects: whether they were delivered on time, and how they have been maintained since. Visit one if you can." },
        { h2: "4. The payment plan and handover terms" },
        { p: "Read how much is due at each stage, and what happens if construction is delayed. Check the expected completion date, the tolerance the contract allows on that date, and on the final area of the unit." },
        { h2: "5. The sale and purchase agreement" },
        { p: "The agreement sets out your rights if the project changes or is delayed, and the conditions for reselling before completion. Have it read by independent legal counsel before you sign." },
        { p: "A note on expectations: we do not make forecasts of prices or rental income. Any figures a seller or developer gives you should be checked independently." },
      ],
    },
  },
  {
    slug: "service-charges",
    date: "2026-09-18",
    minutes: 3,
    title: { en: "Service charges, explained" },
    excerpt: {
      en: "The annual cost of owning an apartment or a villa in a managed community. What it covers, how it is set, and how to compare it.",
    },
    body: {
      en: [
        { p: "Owners of apartments and of most villas in managed communities pay an annual service charge. It is one of the main costs of owning a property in the UAE, and it varies widely between buildings." },
        { h2: "What it covers" },
        { ul: [
          "Maintenance and cleaning of common areas, lifts, pools and gardens",
          "Security and building management",
          "Insurance of the building",
          "Utilities for common areas, and in many towers the cooling plant",
          "A reserve fund for major repairs",
        ] },
        { h2: "How it is set" },
        { p: "Service charges are usually quoted in dirhams per square foot per year and applied to the unit's area. In Dubai, the budget of each building is approved by the Real Estate Regulatory Agency, and the approved rates are published. Rules differ in Abu Dhabi and Ras Al Khaimah." },
        { h2: "How to compare" },
        { p: "Compare the rate per square foot between similar buildings, and look at how it has changed over several years. A very low rate may mean that maintenance is being deferred. Check that the seller has paid all charges to date: the developer will not issue a no objection certificate for the transfer until they have." },
        { p: "Each of our listings shows its service charge where it is known. Figures are indicative and are confirmed before any commitment." },
      ],
    },
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
