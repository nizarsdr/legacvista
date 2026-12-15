import type { PlateId } from "@/content/plates";

/**
 * Community profiles: what each place is like to live in. Keyed by slug (see
 * content/communities.ts). English only while the site is English only.
 * PLACEHOLDER copy: factual drafts, to be checked before launch. No price or
 * return claims.
 */
export type Profile = {
  standfirst: string;
  body: string[];
  facts: { setting: string; pace: string; homes: string; suits: string };
  image: PlateId;
};

export const communitiesPage = {
  title: "Communities",
  intro:
    "Seven places we know well, from the towers of Downtown Dubai to the mangroves of Ras Al Khaimah. What each one is like to live in, and who it suits.",
  factLabels: { setting: "Setting", pace: "Pace", homes: "Homes", suits: "Suits" },
  count: "{n} current listings",
  one: "1 current listing",
  none: "No current listings. We can advise on properties available privately.",
  listingsTitle: "Current listings in {name}",
  distancesTitle: "Distances",
  distancesNote: "Straight-line distances from the centre of the community.",
  enquire: "Ask about {name}",
  read: "Read more",
  back: "All communities",
  others: "Other communities",
};

export const profiles: Record<string, Profile> = {
  "downtown-dubai": {
    standfirst: "The centre of the vertical city. Busy, lit late, and close to everything.",
    body: [
      "Downtown is built around a lake, with the world's tallest tower at its edge and a boulevard drawn in a loop around it. Almost every home is an apartment, from studios to full-floor penthouses, and many look onto the tower or the fountain.",
      "It is urban in a way few places in the region are. You can walk to dinner, to the opera house and to a large mall, and the financial district is across the road. Evenings are the busiest part of the day, when the fountain plays below the towers.",
      "It suits people who want the city at the door: professionals working in DIFC, owners who spend part of the year in Dubai, and buyers who want a well-known address.",
    ],
    facts: { setting: "Towers around a lake and a boulevard", pace: "Busy, best in the evening", homes: "Apartments and penthouses", suits: "City life, short commutes, part-year residents" },
    image: "hero-downtown",
  },
  "palm-jumeirah": {
    standfirst: "A house by the sea, inside the city.",
    body: [
      "The Palm is an island shaped like its name: a trunk of apartment buildings and hotels, a crown of fronds lined with villas, and a crescent breakwater around it all. Almost every home is a few steps from the water.",
      "On the fronds, life is quiet and private. Villas have their own stretch of beach, and the only traffic is residents and their guests. The trunk is livelier, with restaurants, a boardwalk and the monorail to the mainland.",
      "It suits families who want a house on the beach without leaving Dubai, and owners who want a sea-view apartment that is easy to close up for months at a time.",
    ],
    facts: { setting: "Island, with beach along the fronds", pace: "Quiet on the fronds, lively on the trunk", homes: "Villas, beach apartments, penthouses", suits: "Families, second homes" },
    image: "prop-palm",
  },
  "dubai-marina": {
    standfirst: "A canal city of towers, with the beach at the end of the street.",
    body: [
      "Dubai Marina is built along a man-made canal about three kilometres long, with towers on both banks, boats moored below and the beach at JBR a short walk away.",
      "It is one of the most walkable parts of Dubai. A promenade runs the length of the water, and the tram and metro connect it to the rest of the city. Mornings belong to runners and paddle boards; evenings to the restaurants along the canal.",
      "It suits people who like a lively neighbourhood: young professionals, couples, and owners who are in Dubai for part of the year.",
    ],
    facts: { setting: "Towers on both banks of a canal", pace: "Lively all day", homes: "Apartments, many with water views", suits: "Walking, the beach, an active neighbourhood" },
    image: "hero-marina",
  },
  "business-bay": {
    standfirst: "Offices and homes along the water, next door to Downtown.",
    body: [
      "Business Bay lines the Dubai Water Canal just south of Downtown. It began as a business district and has become a mixed one: office towers stand beside residential buildings, hotels and a waterfront promenade.",
      "Weekdays are busy and purposeful, weekends quieter. The canal walk, with its footbridges and views back to the Downtown skyline, is the district's best feature.",
      "It suits those who want to live close to their office, and buyers looking for apartments or whole commercial floors near the centre.",
    ],
    facts: { setting: "Towers along the Dubai Water Canal", pace: "Busy on weekdays, calm at weekends", homes: "Apartments and commercial floors", suits: "Short commutes, owner-occupied offices" },
    image: "prop-businessbay",
  },
  "saadiyat-island": {
    standfirst: "Low buildings, a long natural beach, and the museums of the capital.",
    body: [
      "Saadiyat is an island a few minutes from central Abu Dhabi, with a long natural beach and the Saadiyat Cultural District, home to Louvre Abu Dhabi.",
      "Building is low and spread out. Parts of the beach are protected for nesting turtles, and the pace is unhurried: an early swim, an afternoon at the museum, dinner close to home.",
      "It suits families, people who want space and quiet within reach of the capital, and those drawn by its museums and schools.",
    ],
    facts: { setting: "Island beach beside a cultural district", pace: "Unhurried", homes: "Villas, low-rise apartments", suits: "Families, space and quiet, culture" },
    image: "hero-saadiyat",
  },
  "al-marjan-island": {
    standfirst: "Beachfront apartments facing the sea, with the mountains behind.",
    body: [
      "Al Marjan is a group of reclaimed islands off the coast of Ras Al Khaimah, about an hour's drive north of Dubai. Hotels and apartment buildings face the sea, with the Hajar Mountains on the horizon inland.",
      "It is still taking shape. Several large projects are under construction, so parts of the island are quiet now and will be busier in a few years. Many buyers here are buying off-plan.",
      "It suits buyers who want a beach apartment away from the pace of Dubai, and those prepared to buy into a place that is still being built.",
    ],
    facts: { setting: "Reclaimed islands, beach on every side", pace: "Quiet, changing quickly", homes: "Beachfront apartments, mostly off-plan", suits: "Second homes by the sea" },
    image: "hero-marjan",
  },
  "mina-al-arab": {
    standfirst: "Houses between the beach and the mangroves.",
    body: [
      "Mina Al Arab is a coastal community in Ras Al Khaimah, set between a sandy beach and a lagoon edged with mangroves.",
      "It feels residential and green: villas and townhouses, paths along the water, and birds in the mangroves at first light. The city of Ras Al Khaimah and the mountains are a short drive away.",
      "It suits families who want a house with a garden, and people who want to build their own home on a plot by the sea.",
    ],
    facts: { setting: "Beach and mangrove lagoon", pace: "Calm, residential", homes: "Villas, townhouses, plots", suits: "Families, building your own house" },
    image: "prop-mina-plot",
  },
};
