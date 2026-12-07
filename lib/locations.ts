/**
 * City landing pages: /new-york and /london. Built for the searches buyers
 * actually type ("creative agency New York", "marketing agency NYC", "tech
 * agency London") and for AI answers that list agencies by city.
 *
 * Every fact here must already be true elsewhere on the site: addresses from
 * the contact section, clients and results from lib/cases.ts.
 */

export type Location = {
  slug: "new-york" | "london"
  city: string
  /** Short form used in copy, e.g. NYC. */
  short: string
  officeId: string
  title: string
  description: string
  h1: [string, string]
  intro: string
  /** building: floor and building name shown above the street (UK style); suite: floor shown after it (US style). Both join into the schema streetAddress. */
  address: { building?: string; suite?: string; street: string; locality: string; region?: string; postalCode: string; country: string; area: string }
  mapsUrl: string
  /** What the team does from this office, in search language, linked to services. */
  offer: { name: string; service: string; line: string }[]
  caseSlugs: string[]
  faqs: { q: string; a: string }[]
  other: { slug: string; city: string }
}

const SHARED_CLIENTS =
  "Mars Petcare (Pedigree, Dreamies, Cesar), Fortnum & Mason, Yamaha, Kyndryl, Accenture, Clifford Chance, Barker Beds, Harken Sweets and Yazoo"

export const LOCATIONS: Location[] = [
  {
    slug: "new-york",
    city: "New York",
    short: "NYC",
    officeId: "office-ny",
    title: "Creative, marketing and AI agency in New York",
    description:
      "2PT is a creative, marketing and AI agency at 447 Broadway, New York. Strategy, creative, media and AI tools, run as one team for brands across the US.",
    h1: ["A creative, marketing and AI agency", "in New York."],
    intro:
      "Our headquarters is at 447 Broadway in SoHo: a studio of marketers, creatives and engineers. Strategy, creative, media and the software underneath, run as one team. Brands come to us to launch, to grow, and to build the AI tools their marketing runs on.",
    address: {
      street: "447 Broadway",
      suite: "2nd Floor",
      locality: "New York",
      region: "NY",
      postalCode: "10013",
      country: "US",
      area: "SoHo, Manhattan",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=447+Broadway+New+York+NY+10013",
    offer: [
      {
        name: "Creative agency",
        service: "creative",
        line: "Brand, film, social and content, made to perform in the feed and on the shelf.",
      },
      {
        name: "Marketing and media agency",
        service: "media",
        line: "Paid social, search and retail media on Walmart and Amazon, planned and optimised every week.",
      },
      {
        name: "Technology and AI agency",
        service: "technology",
        line: "Custom AI tools, agents and websites, built inside your stack. Member of the Claude Partner Network.",
      },
      {
        name: "Marketing strategy",
        service: "strategy",
        line: "Positioning, launch plans and a measurement model your CFO can read.",
      },
      {
        name: "Customer intelligence",
        service: "customer-intelligence",
        line: "Dashboards and analysis that show which channels, cohorts and creative are really working.",
      },
    ],
    caseSlugs: ["harken-sweets", "yamaha", "kyndryl", "accenture", "cesar-tripadvisor", "declaration-partners"],
    faqs: [
      {
        q: "Where is 2PT’s New York office?",
        a: "At 447 Broadway, 2nd Floor, New York, NY 10013, in SoHo. New York is our headquarters. Our London studio is at 45 Fitzroy Street in Fitzrovia.",
      },
      {
        q: "What kind of agency is 2PT?",
        a: "A creative, marketing and technology studio. Strategy, creative, media and the software underneath are run by one team, so the campaign, the media plan and the tools behind them are built together.",
      },
      {
        q: "Is 2PT an AI agency?",
        a: "Yes. We build custom AI tools and agents for marketing teams, and we are a member of Anthropic’s Claude Partner Network. AI sits inside the work: it scores creative, runs media and reports results.",
      },
      {
        q: "Which brands has 2PT worked with?",
        a: `${SHARED_CLIENTS}, among others. The case studies show the results.`,
      },
      {
        q: "Do you only work with New York brands?",
        a: "No. We work with brands across the US, from Walmart retail media for Harken Sweets to Kyndryl’s digital pilot. Global accounts run across both studios, like Yamaha in 16 markets.",
      },
      {
        q: "Does 2PT run retail media on Walmart and Amazon?",
        a: "Yes. We run Walmart Connect and Amazon Ads for Harken Sweets, a candy brand stocked in 3,555 Walmart stores, and lifted Amazon ROAS for Barker Beds from 2.89x to 3.43x.",
      },
      {
        q: "Is 2PT the same as 2POINT Agency?",
        a: "No. 2PT is Two Point Technologies, online at 2pt.ai, headquartered at 447 Broadway in New York, with a studio at 45 Fitzroy Street in London. It is not connected to 2POINT Agency.",
      },
      {
        q: "Which industries does 2PT work in?",
        a: "Mostly food and drink, pet care, and technology and finance. That covers Mars Petcare, Fortnum & Mason, Yazoo, Kyndryl, Accenture and ComplyAdvantage, plus DTC brands like Barker Beds.",
      },
      {
        q: "Who owns the work 2PT builds?",
        a: "You do. Creative, code, data and dashboards are built inside your stack and handed over with documentation and training. There is no subscription lock-in.",
      },
      {
        q: "How big is the team?",
        a: "Around 30 people across New York and London: strategists, creatives, media specialists, and data and AI engineers.",
      },
      {
        q: "How does an engagement start?",
        a: "Most start with two weeks of discovery: an audit of the function, the stack and the market. Then a brief, a measurement model and a build plan you can take to finance. Everything we build is yours at the end.",
      },
    ],
    other: { slug: "london", city: "London" },
  },
  {
    slug: "london",
    city: "London",
    short: "London",
    officeId: "office-london",
    title: "Creative, marketing and AI agency in London",
    description:
      "2PT is a creative, marketing and AI agency at 45 Fitzroy Street, London. Strategy, creative, media and AI tools, run as one team for UK and global brands.",
    h1: ["A creative, marketing and AI agency", "in London."],
    intro:
      "Our London studio is at 45 Fitzroy Street in Fitzrovia, working with the team at our New York headquarters. Strategy, creative, media and the software underneath, run as one team. UK and global brands come to us to launch, to grow, and to build the AI tools their marketing runs on.",
    address: {
      building: "4th Floor, Silverstream House",
      street: "45 Fitzroy Street",
      locality: "London",
      postalCode: "W1T 6EB",
      country: "GB",
      area: "Fitzrovia",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Silverstream+House+45+Fitzroy+Street+London+W1T+6EB",
    offer: [
      {
        name: "Creative agency",
        service: "creative",
        line: "Brand, film, social and content, made to perform in the feed and on the shelf.",
      },
      {
        name: "Marketing and media agency",
        service: "media",
        line: "Paid social, search and retail media, from Meta and TikTok to Sainsbury’s Nectar360.",
      },
      {
        name: "Technology and AI agency",
        service: "technology",
        line: "Custom AI tools, agents and websites, built inside your stack. Member of the Claude Partner Network.",
      },
      {
        name: "Marketing strategy",
        service: "strategy",
        line: "Positioning, launch plans and a measurement model your CFO can read.",
      },
      {
        name: "Customer intelligence",
        service: "customer-intelligence",
        line: "Dashboards and analysis that show which channels, cohorts and creative are really working.",
      },
    ],
    caseSlugs: ["fortnum-mason", "pedigree", "barker-beds", "clifford-chance", "fielden", "yazoo"],
    faqs: [
      {
        q: "Where is 2PT’s London office?",
        a: "On the 4th floor of Silverstream House, 45 Fitzroy Street, London W1T 6EB, in Fitzrovia. Our headquarters is at 447 Broadway in New York.",
      },
      {
        q: "What kind of agency is 2PT?",
        a: "A creative, marketing and technology studio. Strategy, creative, media and the software underneath are run by one team, so the campaign, the media plan and the tools behind them are built together.",
      },
      {
        q: "Is 2PT an AI agency?",
        a: "Yes. We build custom AI tools and agents for marketing teams, and we are a member of Anthropic’s Claude Partner Network. AI sits inside the work: it scores creative, runs media and reports results.",
      },
      {
        q: "Which brands has 2PT worked with?",
        a: `${SHARED_CLIENTS}, among others. The case studies show the results.`,
      },
      {
        q: "Do you work with brands outside the UK?",
        a: "Yes. Global accounts run across both studios, like Yamaha in 16 markets and the Connect to Grow films that take Pedigree’s plans to markets across Europe.",
      },
      {
        q: "Does 2PT run retail media in the UK?",
        a: "Yes. For Shandy Shack we ran Sainsbury’s retail media through Nectar360, with 820k impressions in two months, before SHS Drinks bought the brand. We also run Amazon for DTC brands like Barker Beds.",
      },
      {
        q: "Is 2PT the same as 2POINT Agency?",
        a: "No. 2PT is Two Point Technologies, online at 2pt.ai, headquartered at 447 Broadway in New York, with a studio at 45 Fitzroy Street in London. It is not connected to 2POINT Agency.",
      },
      {
        q: "Which industries does 2PT work in?",
        a: "Mostly food and drink, pet care, and technology and finance. That covers Mars Petcare, Fortnum & Mason, Yazoo, Kyndryl, Accenture and ComplyAdvantage, plus DTC brands like Barker Beds.",
      },
      {
        q: "Who owns the work 2PT builds?",
        a: "You do. Creative, code, data and dashboards are built inside your stack and handed over with documentation and training. There is no subscription lock-in.",
      },
      {
        q: "How big is the team?",
        a: "Around 30 people across New York and London: strategists, creatives, media specialists, and data and AI engineers.",
      },
      {
        q: "How does an engagement start?",
        a: "Most start with two weeks of discovery: an audit of the function, the stack and the market. Then a brief, a measurement model and a build plan you can take to finance. Everything we build is yours at the end.",
      },
    ],
    other: { slug: "new-york", city: "New York" },
  },
]

export const getLocation = (slug: string) => LOCATIONS.find((l) => l.slug === slug)
