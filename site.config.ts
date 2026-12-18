import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "The BaKyrie",
  shortName: "The BaKyrie",
  tagline: "Naturally fermented sourdough bread and gourmet cookies, freshly baked in Oakville.",
  category: "Sourdough micro bakery",
  schemaType: "Bakery",
  area: "Oakville, ON",
  siteUrl: "https://the-bakyrie-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "warm-food",
    colors: { accent: "#814921" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Sourdough micro bakery in Oakville",
    headline: "Sourdough bread and gourmet cookies",
    subhead: "The BaKyrie is an Oakville micro bakery baking naturally fermented sourdough with a 36 hour process, plus gourmet cookies. Our sourdough is made with just flour, water, salt and time, for incredible flavour. Friday local delivery within Oakville and free pickup are available. Send us a DM to place your order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/the_bakyrie" },
    images: [
      { src: "/images/post-1.jpg", alt: "Scored sourdough loaves cooling on a wire rack", width: 1206, height: 2144 },
      { src: "/images/post-3.jpg", alt: "Round sourdough loaves in parchment lined baskets", width: 640, height: 1136 },
      { src: "/images/post-7.jpg", alt: "Chocolate chip cookies cooling on a baking tray", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the bakes", href: "#gallery" },
  },

  highlights: [
    "Naturally fermented sourdough",
    "36 hour process",
    "Gourmet cookies",
    "Friday local delivery in Oakville",
    "Free pickup",
  ],

  about: {
    title: "From starter to loaf, every step matters",
    body: [
      "At The BaKyrie, every loaf goes through feeding, fermenting, stretching, folding, shaping, cold proofing, scoring and finally baking. The journey is just as rewarding as the first slice.",
      "We also bake gourmet cookies and mini sourdough loaves for events such as bridal showers, all freshly baked in Oakville.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A scored sourdough loaf on a cooling rack", width: 2306, height: 4096 },
  },

  menu: {
    label: "Bakes",
    title: "What we bake",
    variant: "list",
    showPrices: false,
    priceNote: "Send us a DM to place your order and ask about prices.",
    groups: [
      {
        title: "Bread",
        items: [
          { name: "Sourdough bread", description: "Naturally fermented over a 36 hour process." },
          { name: "Mini sourdough loaves", description: "For events such as bridal showers." },
        ],
      },
      {
        title: "Cookies",
        items: [
          { name: "Gourmet cookies", description: "Freshly baked, perfectly chewy cookies." },
          { name: "Mini cookies", description: "For local businesses and gatherings." },
        ],
      },
      {
        title: "Delivery and pickup",
        items: [
          { name: "Friday local delivery", description: "Local delivery within Oakville." },
          { name: "Free pickup", description: "Pick up your order at no cost." },
        ],
      },
    ],
    footnote: "Send us a DM to place your order.",
  },

  gallery: {
    title: "Fresh from the oven",
    items: [
      { src: "/images/post-1.jpg", width: 1206, height: 2144, alt: "Scored sourdough loaves cooling on a wire rack", caption: "Fresh sourdough", href: "https://www.instagram.com/p/Dg2UqfauOMW/" },
      { src: "/images/post-3.jpg", width: 640, height: 1136, alt: "Round sourdough loaves in parchment lined baskets", caption: "Loaves in baskets", href: "https://www.instagram.com/p/Dasxl-oO2B7/" },
      { src: "/images/post-5.jpg", width: 2306, height: 4096, alt: "A scored sourdough loaf on a cooling rack", caption: "Scored loaf", href: "https://www.instagram.com/p/DWQywjRjl7x/" },
      { src: "/images/post-7.jpg", width: 720, height: 1280, alt: "Chocolate chip cookies cooling on a baking tray", caption: "Gourmet cookies", href: "https://www.instagram.com/p/DUX8ndRDhZK/" },
      { src: "/images/post-6.jpg", width: 3216, height: 5712, alt: "Chocolate chip cookies and oatmeal cookies on a cooling rack", caption: "Cookie selection", href: "https://www.instagram.com/p/DUqTN49Doyc/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "the_bakyrie",
    embeds: ["https://www.instagram.com/p/Dg2UqfauOMW/", "https://www.instagram.com/p/Dasxl-oO2B7/", "https://www.instagram.com/p/DUqTN49Doyc/"],
  },

  order: {
    label: "Order",
    title: "Pre order your sourdough",
    intro: "Send us a DM to place your order. Choose Friday local delivery within Oakville or free pickup.",
    headerCtaLabel: "Order",
    dmMessage: "Hi The BaKyrie! I would like to place an order.\nItems:\nDelivery or pickup:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/the_bakyrie" },
    ],
    note: "Oakville, ON. Friday local delivery and free pickup.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send us a DM to place your order." },
    { q: "Do you deliver?", a: "Yes. Friday local delivery is available within Oakville, and free pickup is available too." },
    { q: "What is in your sourdough?", a: "Our sourdough is made with just flour, water, salt and time, naturally fermented for incredible flavour." },
    { q: "Do you bake for events?", a: "Yes. We bake mini sourdough loaves for events such as bridal showers, and mini cookies for local businesses." },
  ],

  contact: {
    title: "Contact",
    area: "Oakville, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/the_bakyrie/" },
    ],
  },

  seo: {
    title: "The BaKyrie | Sourdough bread and gourmet cookies in Oakville",
    description: "Naturally fermented sourdough bread and gourmet cookies from The BaKyrie, an Oakville micro bakery. Friday local delivery in Oakville and free pickup.",
    keywords: ["The BaKyrie", "sourdough Oakville", "sourdough bread Oakville", "micro bakery Oakville", "gourmet cookies Oakville"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
