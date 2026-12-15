import type { Localized } from "@/lib/types";

/**
 * Communities page copy: a short factual paragraph per community, keyed by
 * slug (see content/communities.ts). PLACEHOLDER copy.
 */
export const communitiesPage = {
  title: { en: "Communities" } as Localized,
  intro: {
    en: "The communities where we list and advise, in Dubai, Abu Dhabi and Ras Al Khaimah.",
  } as Localized,
  count: { en: "{n} current listings" } as Localized,
  one: { en: "1 current listing" } as Localized,
  none: { en: "No current listings. Enquire for properties available privately." } as Localized,
  view: { en: "View listings" } as Localized,
  enquire: { en: "Enquire" } as Localized,

  about: {
    "downtown-dubai": {
      en: "The district around Burj Khalifa and the Dubai Fountain, with apartments and penthouses in towers on Sheikh Mohammed bin Rashid Boulevard. Close to DIFC and to the Business Bay canal.",
    },
    "palm-jumeirah": {
      en: "A man-made island with villas on the fronds and apartment buildings along the trunk. Most properties have direct access to the beach or views across the water.",
    },
    "dubai-marina": {
      en: "A dense residential district built around a canal, with a promenade, the beach at JBR and the tram. Mostly apartments, many with marina or sea views.",
    },
    "business-bay": {
      en: "Mixed offices and residences on both sides of the Dubai Water Canal, next to Downtown. A source of both apartments and commercial floors.",
    },
    "saadiyat-island": {
      en: "An island in Abu Dhabi with a protected beach, low-rise residences and the Saadiyat Cultural District, home to Louvre Abu Dhabi.",
    },
    "al-marjan-island": {
      en: "Reclaimed islands off the coast of Ras Al Khaimah, with beachfront apartments and hotels, and a number of projects under construction.",
    },
    "mina-al-arab": {
      en: "A coastal community in Ras Al Khaimah with villas, townhouses and plots between the beach and a mangrove lagoon.",
    },
  } as Record<string, Localized>,
};
