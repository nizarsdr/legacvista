import type { Community } from "@/lib/types";

/**
 * Communities. Coordinates are public, community-level reference points.
 * Lines are short factual descriptions (PLACEHOLDER copy).
 */
export const communities: Community[] = [
  {
    slug: "downtown-dubai",
    emirate: "dubai",
    name: { en: "Downtown Dubai" },
    coords: [25.1972, 55.2744],
    line: { en: "The city's vertical centre: towers around a boulevard and a lake." },
  },
  {
    slug: "palm-jumeirah",
    emirate: "dubai",
    name: { en: "Palm Jumeirah" },
    coords: [25.1124, 55.139],
    line: { en: "A reclaimed island of fronds and a crescent, set into the Gulf." },
  },
  {
    slug: "dubai-marina",
    emirate: "dubai",
    name: { en: "Dubai Marina" },
    coords: [25.0805, 55.1403],
    line: { en: "Towers on both banks of a three-kilometre canal, open to the sea." },
  },
  {
    slug: "business-bay",
    emirate: "dubai",
    name: { en: "Business Bay" },
    coords: [25.1857, 55.2721],
    line: { en: "Offices and residences along the extended Dubai Water Canal." },
  },
  {
    slug: "saadiyat-island",
    emirate: "abu-dhabi",
    name: { en: "Saadiyat Island" },
    coords: [24.545, 54.434],
    line: { en: "Low density by the sea, beside the cultural district." },
  },
  {
    slug: "al-marjan-island",
    emirate: "rak",
    name: { en: "Al Marjan Island" },
    coords: [25.683, 55.738],
    line: { en: "Four coral-shaped islands off the Ras Al Khaimah coast." },
  },
  {
    slug: "mina-al-arab",
    emirate: "rak",
    name: { en: "Mina Al Arab" },
    coords: [25.7, 55.83],
    line: { en: "Beach, lagoon and mangroves, with the Hajar range inland." },
  },
];

export const communityBySlug = (slug: string) => communities.find((c) => c.slug === slug);
