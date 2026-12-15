/**
 * English dictionary: the source of all interface copy.
 * The site is English only; a second locale would add a dictionary of the same shape.
 *
 * Tone: Swiss restraint. Short factual sentences. Never "dream", "luxury
 * lifestyle", "once in a lifetime", exclamation marks or return claims.
 */
const en = {
  meta: {
    title: "LegaC Vista Properties",
    titleTemplate: "%s · LegaC Vista Properties",
    description:
      "A Swiss real estate house in the UAE: residences and select commercial property in Dubai, Abu Dhabi and Ras Al Khaimah. Part of the LegaC group.",
  },

  a11y: {
    skip: "Skip to content",
    home: "LegaC Vista Properties",
    primaryNav: "Primary",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    gridToggle: "Press Shift + G to show the layout grid",
  },

  nav: {
    collection: "Properties",
    communities: "Communities",
    advisory: "Advisory",
    about: "About",
    journal: "Journal",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
  },

  home: {
    hero: {
      headline: "Residences and select commercial property in the UAE.",
      intro:
        "LegaC Vista Properties is a Swiss real estate house in the UAE, advising buyers and owners in Dubai, Abu Dhabi and Ras Al Khaimah. Part of the LegaC group.",
      primary: "View properties",
      secondary: "Speak to an advisor",
    },
    intro: {
      label: "About us",
      title: "A Swiss real estate house in the UAE.",
      body: "We bring Swiss standards to property in the Emirates: every listing verified before it is shown, every figure checked, and one advisor who stays with each client from the first conversation to the transfer of title.",
      link: "More about us",
    },
    featured: { label: "Properties", title: "Current listings", viewAll: "View all properties" },
    services: { label: "Advisory", title: "How we can help", link: "More about our advisory" },
    communities: { label: "Communities", title: "Where we work", link: "All communities", read: "About {name}" },
    journal: { label: "Journal", title: "Notes for buyers and owners", all: "All articles" },
    contact: {
      title: "Speak to an advisor",
      body: "Tell us what you are looking for, or what you would like to sell. We reply within one working day.",
      button: "Contact us",
    },
  },

  journal: {
    title: "Journal",
    intro: "Short, practical notes on buying, selling and owning property in the UAE.",
    read: "Read the article",
    back: "All articles",
    minutes: "{n} min read",
    disclaimer: "General information only. Not legal, tax or financial advice. Check the current rules with counsel before acting.",
    more: "More articles",
  },

  contactForm: {
    interest: "Subject",
    interests: { buying: "Buying", selling: "Selling", "off-plan": "Off-plan", other: "Something else" },
    messageDefault: "",
  },

  listing: {
    reference: "Reference",
    community: "Community",
    building: "Building",
    type: "Type",
    floor: "Floor",
    size: "Size",
    plot: "Plot",
    price: "Price",
    bedrooms: "Bedrooms",
    beds: "Beds",
    bathrooms: "Bathrooms",
    status: "Status",
    completion: "Completion",
    developer: "Developer",
    orientation: "Orientation",
    view: "View",
    coordinates: "Coordinates",
    serviceCharge: "Service charge",
    perSqftYear: "AED / sq ft / yr",
    tenure: "Tenure",
    freehold: "Freehold",
    leasehold: "Leasehold",
    permit: "Advertising permit",
    onRequest: "On request",
    studio: "Studio",
    notApplicable: "—",
    indicative: "Figures are indicative and subject to verification.",
    open: "Open the data sheet",
    types: { apartment: "Apartment", penthouse: "Penthouse", villa: "Villa", plot: "Plot", commercial: "Commercial" },
    statuses: { ready: "Ready", "off-plan": "Off-plan" },
    views: {
      sea: "Sea", marina: "Marina", skyline: "Skyline", golf: "Golf", desert: "Desert", canal: "Canal",
      mountains: "Mountains", park: "Park", "cultural-district": "Cultural district",
    },
  },

  index: {
    number: "04",
    label: "Index",
    title: "Properties",
    intro: "Every property we currently list. Filter and sort the table, or switch to the gallery.",
    filters: "Filters",
    emirate: "Emirate",
    community: "Community",
    type: "Type",
    bedrooms: "Bedrooms",
    price: "Price",
    status: "Status",
    all: "All",
    any: "Any",
    reset: "Reset filters",
    priceBands: { lt5: "Under AED 5M", "5-15": "AED 5–15M", "15-30": "AED 15–30M", gt30: "Over AED 30M", request: "On request" },
    view: "View",
    views: { table: "Table", gallery: "Gallery" },
    results: "{n} of {total} properties",
    empty: "No property matches these filters.",
    sortBy: "Sort by {col}",
  },

  property: {
    number: "05",
    back: "All properties",
    sections: {
      data: "Data sheet",
      plates: "Photographs",
      plan: "Plan",
      location: "Location",
      note: "Building",
    },
    hero: { facing: "Facing", elevation: "Elevation", coordinates: "Coordinates" },
    data: { views: "Views", plotSize: "Plot size", elevation: "Unit elevation", sqm: "m²" },
    plates: { open: "Open plate {n} of {total}", close: "Close", prev: "Previous plate", next: "Next plate", dialog: "Plates" },
    plan: {
      intro: "Arrangement of the rooms. The top edge is the window side.",
      levels: { main: "Plan", ground: "Ground floor", first: "First floor" },
      north: "N",
      scale: "{n} m",
      plotEnvelope: "Buildable envelope, indicative",
      setback: "Setback {n} m",
      note: "Schematic, generated from the listing data. Not the unit's plan. The developer's plan is available on request.",
      rooms: {
        living: "Living", dining: "Dining", kitchen: "Kitchen", bedroom: "Bedroom", primary: "Bedroom", bath: "Bath",
        entry: "Entry", hall: "Hall", terrace: "Terrace", majlis: "Majlis", maid: "Staff", core: "Core", wc: "WC",
        open: "Open floor", garden: "Garden",
      },
    },
    location: {
      intro: "Straight-line distances from the community reference point.",
      distance: "{n} km",
      straight: "Straight-line distance. Travel times vary.",
      enquire: "Enquire",
      thisProperty: "This property",
    },
    note: { developer: "Developer", completion: "Completion" },
    pdf: { label: "Data sheet, PDF", soon: "Prepared on request" },
    enquiry: {
      title: "Enquire",
      intro: "Write to the advisor responsible for this property. We reply within one working day.",
      name: "Name",
      email: "Email",
      phone: "Telephone (optional)",
      message: "Message",
      messageDefault: "I would like more information about {ref}.",
      consent: "I agree that LegaC Vista Properties may use these details to answer my enquiry, as set out in the privacy policy.",
      submit: "Send enquiry",
      sending: "Sending",
      sent: "Thank you. Your enquiry has been received.",
      error: "The enquiry could not be sent. Please write to {email}.",
      notConnected: "This form is not yet connected. Please write to {email}.",
      discretion: "Enquiries are handled in confidence and shared only with the advisor responsible.",
      whatsapp: "WhatsApp",
      required: "Required",
    },
    pager: { prev: "Previous", next: "Next" },
  },

  emirates: {
    dubai: "Dubai",
    "abu-dhabi": "Abu Dhabi",
    rak: "Ras Al Khaimah",
  },

  compass: {
    N: "north",
    NE: "north-east",
    E: "east",
    SE: "south-east",
    S: "south",
    SW: "south-west",
    W: "west",
    NW: "north-west",
  },

  footer: {
    offices: "Offices",
    sitemap: "Index",
    legal: "Legal",
    imprint: "Imprint",
    privacy: "Privacy",
    terms: "Terms",
    cookies: "Cookies",
    regulatory: "Regulatory",
    brokerageLicence: "Brokerage licence",
    reraOrn: "RERA ORN",
    tradeLicence: "Trade licence",
    group: "Part of the LegaC group",
    disclaimer:
      "The information on this site is for general purposes only. It is not an offer, and it is not legal, tax or financial advice. Property details are indicative and subject to verification. This site is operated by LegaC Vista Properties and is separate from the investment activities of LegaC Capital AG.",
    rights: "All rights reserved.",
    contact: "Contact",
  },

  system: {
    title: "Design system",
    intro: "Palette, type scale, grid and marks used across the site. Internal reference; not indexed.",
    palette: "Palette",
    type: "Typography",
    marks: "Marks",
    grid: "Grid",
    sample: "Downtown, floor 64, facing north-west",
  },
};

export default en;
export type Dictionary = typeof en;
