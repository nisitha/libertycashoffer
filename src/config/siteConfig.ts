export const siteConfig = {
  brand: {
    name: "Liberty Cash Offer LLC",
    shortName: "Liberty Cash Offer",
    logoPath: "/images/logo.png",
    tagline: "Serving the Greater Philadelphia area",
  },
  contact: {
    phoneDisplay: "(484) 743-9200",
    phoneHref: "tel:+14847439200",
    email: "libertycashoffer@gmail.com",
    officeAddress: "1820 Chapel Ave W, Suite 300 Cherry Hill, NJ 08002",
  },
  seo: {
    title: "We Buy Houses in Philadelphia for Cash | Liberty Cash Offer LLC",
    description:
      "Sell your Philadelphia house fast for cash. No repairs, no agent commissions, and no closing surprises. Get a fair, no-obligation cash offer in 24 hours.",
  },
  navLinks: [
    { label: "How It Works", href: "#how-it-works" },
    { label: "What We Buy", href: "#what-we-buy" },
    { label: "Why Us", href: "#why-us" },
    { label: "Service Area", href: "#service-area" },
    { label: "Blog", href: "#blog" },
  ],
  counties: [
    "Philadelphia",
    "Delaware County",
    "Montgomery County",
    "Bucks County",
    "Chester County",
  ],
  neighborhoods: [
    "Kensington",
    "Frankford",
    "Mayfair",
    "Germantown",
    "Port Richmond",
    "Upper Darby",
    "Northeast Philly",
    "West Philly",
  ],
  hero: {
    locationBadge: "Greater Philadelphia & Surrounding Counties",
    headline: "We buy houses in Philadelphia for cash.",
    subheadline:
      "Skip the repairs, showings, and agent commissions. Tell us about your property and get a fair, no-obligation cash offer—then close on the date you choose.",
    primaryCta: {
      label: "Get My Free Cash Offer",
      href: "#offer-form",
    },
    checkmarks: [
      "Zero agent commissions or fees",
      "Buy as-is — leave the mess",
      "Close in as little as 14 days",
    ],
  },
  trustBar: [
    {
      label: "Local Buyer",
      value: "Philly Born & Based",
      detail: "Direct buyer, never a call center",
    },
    {
      label: "Turnaround",
      value: "24-Hour Offers",
      detail: "Clear written offer, zero obligation",
    },
    {
      label: "Repairs Needed",
      value: "$0 Out of Pocket",
      detail: "We buy completely as-is",
    },
    {
      label: "Closing",
      value: "Your Timeline",
      detail: "14 days or whenever you're ready",
    },
  ],
  howItWorks: {
    eyebrow: "How It Works",
    headline: "Three steps, no surprises.",
    ctaLabel: "Start step one",
    ctaHref: "#offer-form",
    steps: [
      {
        number: "01",
        title: "Tell us about the house",
        description:
          "Share your property address and a few quick details online or by phone. It takes under two minutes.",
      },
      {
        number: "02",
        title: "We review the property",
        description:
          "We evaluate your home's condition and local Philly comps—no formal appraisal or endless walkthroughs.",
      },
      {
        number: "03",
        title: "Receive your cash offer",
        description:
          "Get a straightforward, written cash offer within 24 hours with zero fees and zero pressure to accept.",
      },
      {
        number: "04",
        title: "Choose your closing date",
        description:
          "Pick the day that works for your move. We handle the title work and close at a reputable local title company.",
      },
    ],
  },
  whatWeBuy: {
    eyebrow: "What We Buy",
    headline: "If it's a house in Philly, we'll look at it.",
    subheadline:
      "Whether your property needs a full gut renovation or you simply want a fast, private sale, we buy houses in any condition.",
    ctaLabel: "Get My Cash Offer",
    ctaHref: "#offer-form",
    situations: [
      {
        title: "Inherited a property",
        description:
          "Probate, out-of-state estates, or a house full of belongings—we buy as-is so you don't have to clean it out.",
      },
      {
        title: "Behind on payments",
        description:
          "Facing pre-foreclosure or mounting liens? A fast cash closing can help protect your equity and credit.",
      },
      {
        title: "Tired of being a landlord",
        description:
          "We buy rentals with tenants in place, non-paying occupants, or properties with deferred maintenance.",
      },
      {
        title: "Divorce or separation",
        description:
          "Avoid months of listing prep and showings with a clean, predictable sale on a timeline both parties agree on.",
      },
      {
        title: "The repairs are too much",
        description:
          "Roof leaks, foundation issues, fire damage, or L&I violations—we take on the heavy lifting after closing.",
      },
      {
        title: "Relocating or downsizing",
        description:
          "Need to move quickly for a job or family? Skip the uncertainty of buyer financing falling through.",
      },
    ],
  },
} as const;
