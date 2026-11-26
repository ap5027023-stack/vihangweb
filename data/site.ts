/**
 * Central business details. EVERYTHING marked PLACEHOLDER must be replaced with
 * confirmed information before launch. Nothing here is a real claim about the business.
 */
export const site = {
  name: "Vihang for Travellers",
  shortName: "Vihang",
  tagline: "India feels closer with a local friend.",
  url: "https://example.com", // PLACEHOLDER: production domain
  description:
    "Personalized local experiences in Agra: heritage, food, markets and culture with someone who knows the city like home.",

  /** Flip to false once all PLACEHOLDER values are replaced. Shows a dev banner when true. */
  isPlaceholderContent: true,

  business: {
    /** PLACEHOLDER: registered legal name, registration details, GST etc. */
    legalName: "[Registered business name: to be added]",
    registration: "[Registration / GSTIN: to be added]",
    /** Never claim guide authorization unless it exists. Set to true ONLY with proof. */
    hasAuthorizedGuideLicence: false,
    guideLicenceNote:
      "[Guide authorization details: to be added if applicable. Do not claim authorization without it.]",
  },

  contact: {
    // PLACEHOLDERS: replace with real details
    phone: "+91 00000 00000",
    whatsapp: "+910000000000",
    email: "hello@example.com",
    address: "[Office address, Agra, Uttar Pradesh, India: to be added]",
    hours: "[Response hours: to be added]",
    responseTime: "[Typical response time: to be confirmed]",
  },

  social: [
    // PLACEHOLDER URLs: remove any the business does not use
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Facebook", href: "https://facebook.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
  ],

  hero: {
    heading: "Discover Agra Beyond the Ordinary.",
    text: "Explore India's heritage, culture and hidden experiences with someone who knows the city like home.",
    primaryCta: { label: "Explore Experiences", href: "#experiences" },
    secondaryCta: { label: "Plan My Trip", href: "#contact" },
    trustLine:
      "Personalized local experiences. Honest recommendations. Memorable journeys.",
    image: "/images/taj-mahal-reflection.jpg",
    imageAlt: "The Taj Mahal and its reflecting pool in warm early light",
  },

  story: {
    heading: "Experience India through a genuine local connection.",
    paragraphs: [
      "We started from a simple belief: the best way to understand a place is to spend time with someone who belongs to it. Agra is more than one monument. It is bazaars at opening time, tea at a corner stall, craft traditions passed down in families and stories that rarely fit on a signboard.",
      "Our job is to be the local friend you wish you had on arrival: someone who gives honest recommendations, respects your pace and your culture, and helps you see the city in a way that feels personal.",
    ],
    values: [
      "Genuine hospitality",
      "Respect for different cultures",
      "Passion for Agra",
      "Honest recommendations",
      "Personalized assistance",
    ],
    /** PLACEHOLDER: add a real founder name and photo. Do not invent achievements. */
    founder: {
      name: "[Founder name: to be added]",
      role: "[Role: to be added]",
      image: "",
      imageAlt: "Founder portrait: to be added",
    },
  },

  inquiry: {
    afterSubmit: [
      "Your details open in WhatsApp (or your email app) so you can send them to us directly.",
      "We read your interests, dates and budget, and reply with questions or suggestions.",
      "We send a personalized plan with transparent pricing. You decide with no obligation.",
    ],
  },
} as const;
