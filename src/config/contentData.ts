export interface ArticleItem {
  slug: string;
  type: "guide" | "article";
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const articlesAndGuides: ArticleItem[] = [
  {
    slug: "selling-an-inherited-house-in-philadelphia",
    type: "guide",
    category: "SELLER GUIDE",
    readTime: "6 MIN",
    title: "Selling an Inherited House in Philadelphia",
    excerpt:
      "Probate timelines, clearing out belongings, and how to sell an estate property without out-of-pocket repairs.",
    sections: [
      {
        heading: "Understanding Pennsylvania Probate",
        body: "When you inherit a home in Philadelphia, the Register of Wills issues Letters Testamentary or Letters of Administration before the property can be transferred. You can still request a cash offer and line up closing while probate is underway.",
      },
      {
        heading: "Leave Belongings & Repairs Behind",
        body: "Estate cleanouts can take weeks and cost thousands. Selling as-is lets family members take what they want and leave the rest—furniture, appliances, and deferred maintenance included.",
      },
      {
        heading: "Coordinating Multiple Heirs",
        body: "We work directly with your estate attorney and title company so proceeds are distributed cleanly at closing without upfront contractor bills.",
      },
    ],
  },
  {
    slug: "how-to-stop-foreclosure-in-pennsylvania",
    type: "guide",
    category: "SELLER GUIDE",
    readTime: "6 MIN",
    title: "How to Stop Foreclosure in Pennsylvania",
    excerpt:
      "Understanding pre-foreclosure notices, sheriff sale timelines, and how a fast cash sale can protect your equity.",
    sections: [
      {
        heading: "Act 6 and Act 91 Notices",
        body: "Pennsylvania lenders must send formal pre-foreclosure notices before filing a complaint. Responding early gives you the widest range of options, including a direct cash sale.",
      },
      {
        heading: "Selling Before the Sheriff Sale",
        body: "Even if a sheriff sale date is scheduled, a cash buyer can often close in 14 days, pay off the mortgage balance, and preserve any remaining equity.",
      },
      {
        heading: "No Bank Delays",
        body: "Traditional buyers rely on mortgage underwriting that can take 45–60 days. Direct cash removes financing contingencies when time matters most.",
      },
    ],
  },
  {
    slug: "selling-a-rental-property-with-tenants-in-place",
    type: "guide",
    category: "SELLER GUIDE",
    readTime: "5 MIN",
    title: "Selling a Rental Property With Tenants in Place",
    excerpt:
      "Your options when selling an occupied rowhome or duplex—without waiting for leases to expire.",
    sections: [
      {
        heading: "Selling With Active Leases",
        body: "You do not have to evict tenants or wait for a lease to end before selling. Direct cash buyers regularly purchase tenant-occupied rowhomes and multi-family properties.",
      },
      {
        heading: "Avoiding Showings & Disruption",
        body: "Listing on the MLS means coordinating dozens of showings around tenant schedules. A direct sale requires only a single brief walkthrough.",
      },
      {
        heading: "Handling Late Rent or L&I Issues",
        body: "If your rental has fallen behind on rent or needs city L&I compliance work, we factor that into our offer and handle it after closing.",
      },
    ],
  },
  {
    slug: "cash-offer-vs-listing-with-an-agent-in-philadelphia",
    type: "article",
    category: "COMPARISON",
    readTime: "8 MIN",
    title: "Cash Offer vs Listing With an Agent in Philadelphia",
    excerpt:
      "Compare net proceeds, closing timelines, and repair costs between a direct cash sale and a traditional MLS listing.",
    sections: [
      {
        heading: "Net Proceeds After Commissions & Repairs",
        body: "While an MLS listing may bring a higher gross price, 5–6% agent commissions, seller closing costs, and inspection credits often narrow the gap significantly.",
      },
      {
        heading: "Timeline & Certainty",
        body: "A cash offer closes in as little as 14 days with zero financing contingencies, whereas traditional sales average 45–90+ days.",
      },
    ],
  },
  {
    slug: "wholesaler-vs-direct-cash-buyer",
    type: "article",
    category: "COMPARISON",
    readTime: "7 MIN",
    title: "Wholesaler vs Direct Cash Buyer",
    excerpt:
      "Learn how to tell if you're speaking with the actual buyer or a middleman looking to assign your contract.",
    sections: [
      {
        heading: "What Wholesalers Do",
        body: "Wholesalers put your house under contract and then shop that contract to other investors for a fee. If they can't find a buyer, the deal falls through.",
      },
      {
        heading: "Why Direct Buyers Matter",
        body: "Liberty Cash Offer LLC buys directly with our own funds—no assignment games, no last-minute price drops.",
      },
    ],
  },
  {
    slug: "how-much-do-cash-home-buyers-pay-in-philadelphia",
    type: "article",
    category: "PRICING",
    readTime: "8 MIN",
    title: "How Much Do Cash Home Buyers Pay in Philadelphia?",
    excerpt:
      "A transparent breakdown of how local comps, repair estimates, and holding costs shape a cash offer.",
    sections: [
      {
        heading: "The Formula Behind a Cash Offer",
        body: "We start with After-Repair Value (ARV) based on recent Philadelphia neighborhood comps, then subtract estimated renovation and holding costs.",
      },
      {
        heading: "What You Save",
        body: "You pay $0 in commissions, $0 in repairs, and $0 in cleanout costs—making the net number straightforward and predictable.",
      },
    ],
  },
  {
    slug: "selling-a-house-with-fire-damage-in-philadelphia",
    type: "article",
    category: "PROPERTY CONDITION",
    readTime: "7 MIN",
    title: "Selling a House With Fire Damage in Philadelphia",
    excerpt:
      "How to sell a fire- or smoke-damaged property as-is without managing contractors or city permits.",
    sections: [
      {
        heading: "Why Traditional Buyers Walk Away",
        body: "Banks rarely finance homes with active fire or structural damage. A cash buyer can purchase the property as-is.",
      },
      {
        heading: "Fast Relief After a Loss",
        body: "Whether you've settled with insurance or want to move on quickly, we handle the full rehab after closing.",
      },
    ],
  },
  {
    slug: "philadelphia-li-violations-and-selling-your-house",
    type: "article",
    category: "PHILADELPHIA SPECIFICS",
    readTime: "7 MIN",
    title: "Philadelphia L&I Violations and Selling Your House",
    excerpt:
      "What to know about open Licenses & Inspections violations, fines, and how title companies handle them at closing.",
    sections: [
      {
        heading: "Open Violations Don't Block a Cash Sale",
        body: "You don't have to pull permits or hire contractors to clear L&I violations before selling to a direct cash buyer.",
      },
      {
        heading: "Clearing Municipal Liens at Closing",
        body: "The title company pays off recorded fines or back taxes directly from sale proceeds at the closing table.",
      },
    ],
  },
  {
    slug: "selling-a-house-during-divorce-in-pennsylvania",
    type: "article",
    category: "SITUATIONS",
    readTime: "7 MIN",
    title: "Selling a House During Divorce in Pennsylvania",
    excerpt:
      "How a neutral, fast cash sale helps both parties divide equity cleanly and move forward.",
    sections: [
      {
        heading: "Avoiding Prolonged Showings",
        body: "Keeping a house market-ready during a divorce adds stress. A single walkthrough and a firm closing date keep things simple.",
      },
      {
        heading: "Clean Equity Distribution",
        body: "Title and attorneys distribute net proceeds according to your settlement agreement.",
      },
    ],
  },
];

export function toAreaSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
