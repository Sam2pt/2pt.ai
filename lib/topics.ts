/**
 * Topic landing pages for the searches where we have real proof:
 * retail media, AI creative, CPG and paid social. Every stat must already
 * be on a case page (lib/cases.ts) or a service page (lib/services.ts).
 */

export type Topic = {
  slug: string
  /** Link label, in the words people search. */
  name: string
  title: string
  description: string
  h1: [string, string]
  intro: string
  stats: { value: string; label: string; caseSlug?: string }[]
  capabilities: { title: string; body: string }[]
  /** One line naming the platforms, brands or tools involved. */
  stack: { label: string; line: string }
  caseSlugs: string[]
  faqs: { q: string; a: string }[]
  services: string[]
}

export const TOPICS: Topic[] = [
  {
    slug: "retail-media-agency",
    name: "Retail media agency",
    title: "Retail media agency for Walmart Connect, Amazon and Nectar360",
    description:
      "2PT runs retail media on Walmart Connect, Amazon Ads and Sainsbury’s Nectar360, with the creative built for the shelf. Offices in New York and London.",
    h1: ["A retail media agency", "that sells on the shelf."],
    intro:
      "Retail media is where the sale happens. We plan, bid and report on Walmart, Amazon and Sainsbury’s, and make the creative the shelf needs. One team, so the keyword list, the product page and the ad all pull the same way.",
    stats: [
      { value: "3,555", label: "Walmart stores carrying Harken Sweets, run on Walmart Connect and Amazon", caseSlug: "harken-sweets" },
      { value: "3.43x", label: "Amazon ROAS for Barker Beds, up from 2.89x", caseSlug: "barker-beds" },
      { value: "$3.31", label: "Cost per sale on Sainsbury’s Nectar360 for Shandy Shack", caseSlug: "shandy-shack" },
    ],
    capabilities: [
      {
        title: "Retail media across the networks",
        body: "Walmart Connect, Amazon Ads and Sainsbury’s Nectar360. Bidding, placement, storefront and reporting.",
      },
      {
        title: "Account audits that find the waste",
        body: "Our Harken audit found 30% of keyword spend going to low performers. We fix the structure before we add budget.",
      },
      {
        title: "Retail media creative",
        body: "The shelf is the ad. Product pages, banners and video built for each platform, not resized from TV.",
      },
      {
        title: "Seasonal pushes, planned a year out",
        body: "Halloween, holiday, New Year and Valentine’s for Harken, each with its own keywords, creative and budget.",
      },
      {
        title: "Measurement you can take to finance",
        body: "ROAS, cost per sale and new-to-brand customers, read with the rest of your media in one place.",
      },
    ],
    stack: {
      label: "Networks",
      line: "Walmart Connect and Amazon Ads in the US. Sainsbury’s Nectar360 in the UK.",
    },
    caseSlugs: ["harken-sweets", "barker-beds", "shandy-shack"],
    faqs: [
      {
        q: "What does a retail media agency do?",
        a: "It plans, buys and optimises ads inside retailers’ own platforms, like Walmart Connect and Amazon Ads, where shoppers are ready to buy. 2PT also makes the creative and product content those ads point to.",
      },
      {
        q: "Which retail media networks does 2PT run?",
        a: "Walmart Connect and Amazon Ads in the US, and Sainsbury’s Nectar360 in the UK. We run Walmart and Amazon together for Harken Sweets, and Amazon alongside Google and Meta for Barker Beds.",
      },
      {
        q: "Can 2PT audit our existing retail media account?",
        a: "Yes, and most engagements start there. For Harken Sweets the audit found 30% of keyword spend was wasted, and the plan that followed ran four seasonal pushes across Walmart and Amazon.",
      },
      {
        q: "Do you make the retail media creative too?",
        a: "Yes. Product pages, sponsored brand creative, banners and video are made by the same team that runs the media, so creative and keywords are tested together.",
      },
      {
        q: "Do you work with challenger brands?",
        a: "Often. Harken Sweets is a vegan, low-sugar candy brand in 3,555 Walmart stores. Shandy Shack was a challenger beer when we ran its Sainsbury’s retail media, before SHS Drinks bought it.",
      },
      {
        q: "How do you measure retail media?",
        a: "ROAS and cost per sale on the platform, then the bigger picture: new-to-brand customers, total sales and how retail media works with the rest of your spend.",
      },
    ],
    services: ["media", "creative"],
  },
  {
    slug: "ai-creative-agency",
    name: "AI creative agency",
    title: "AI creative agency in New York and London",
    description:
      "2PT is an AI creative agency and Claude Partner Network member. Campaign ideas, generative variants scored before they ship, and the AI tools behind them.",
    h1: ["An AI creative agency,", "with the engineers to back it."],
    intro:
      "Plenty of agencies use AI. We build it. Our creatives and engineers sit in one team: we write the idea, build the pipeline that makes the variants, score every one before it ships, and hand you the tools at the end. We are a member of Anthropic’s Claude Partner Network.",
    stats: [
      { value: "Claude", label: "Partner Network member. Claude is the foundation of what we build" },
      { value: "71M+", label: "Impressions from the Kyndryl pilot’s single media model", caseSlug: "kyndryl" },
      { value: "2", label: "AI products live: Chedder for AI search audits, Lumen for customer intelligence" },
    ],
    capabilities: [
      {
        title: "Campaign concept and creative platform",
        body: "The one idea the year hangs off, and the executions that carry it across every channel.",
      },
      {
        title: "Generative variant pipelines",
        body: "Hundreds of variants from one hero concept, across aspect ratios, formats and markets.",
      },
      {
        title: "Pre-flight creative scoring",
        body: "Every variant scored on hook strength, brand fit and predicted click-through before media touches it.",
      },
      {
        title: "Brand compliance at variant scale",
        body: "Six checks on every file: claims, tone, legal, personal data, image safety and sentiment. Auditable.",
      },
      {
        title: "AI search visibility",
        body: "Chedder shows whether ChatGPT, Perplexity and Google’s AI answers recommend your brand, and what to fix.",
      },
    ],
    stack: {
      label: "Built on",
      line: "Anthropic’s Claude, inside your own stack. Our products: Chedder (chedder.2pt.ai) and Lumen (lumen.2pt.ai).",
    },
    caseSlugs: ["kyndryl", "moments-of-space", "accenture", "yamaha"],
    faqs: [
      {
        q: "What is an AI creative agency?",
        a: "A creative agency that uses AI in how the work is made and measured, not only in the pitch. At 2PT that means generative variant pipelines, creative scored before it runs, and custom AI tools built by our own engineers.",
      },
      {
        q: "Does 2PT use generative AI to make creative?",
        a: "Yes, for volume. A senior team writes the idea and the hero work. Then a pipeline makes the variants across formats and markets, and every one is scored and checked before it ships.",
      },
      {
        q: "How do you keep AI creative on brand and safe?",
        a: "Every file goes through six checks: claims, tone, legal, personal data, image safety and sentiment. The checks are logged, so legal and brand teams can audit them.",
      },
      {
        q: "What is the Claude Partner Network?",
        a: "Anthropic’s program for firms that build on Claude. As a member, 2PT gets access, co-engineering support and the partner roadmap, and uses Claude as the foundation for the AI tools it builds.",
      },
      {
        q: "Can 2PT get our brand into AI search answers?",
        a: "We start with Chedder, our AI search audit. It runs the questions shoppers ask ChatGPT, Perplexity and Google, shows whether your brand appears, and lists the content and schema fixes to close each gap.",
      },
      {
        q: "Who owns the AI tools you build?",
        a: "You do. Tools, prompts, data and code are built in your environment and handed over with documentation and training. Nothing is rented.",
      },
    ],
    services: ["creative", "technology"],
  },
  {
    slug: "cpg-marketing-agency",
    name: "CPG marketing agency",
    title: "CPG marketing agency for food, drink and pet brands",
    description:
      "2PT is a CPG marketing agency for food, drink and pet brands: Mars Petcare, Fortnum & Mason, Extra, Yazoo. Launches, social, retail media and sales films.",
    h1: ["Marketing for the brands", "people buy every week."],
    intro:
      "Food, drink and pet care are most of our work. We launch products, keep icons in the feed, sell plans to retailers and run the retail media that closes the sale. Clients include Mars Petcare, Mars Wrigley, Fortnum & Mason and FrieslandCampina’s Yazoo.",
    stats: [
      { value: "$4.3M", label: "Christmas revenue from paid social for Fortnum & Mason", caseSlug: "fortnum-mason" },
      { value: "300k+", label: "More people reached than forecast for the Extra Refreshers launch", caseSlug: "extra-refreshers" },
      { value: "28x", label: "The conservative lead forecast for Fielden’s whisky launch", caseSlug: "fielden" },
    ],
    capabilities: [
      {
        title: "Product and brand launches",
        body: "From a new whisky to a new gum flavour. Strategy, creative and media planned as one launch.",
      },
      {
        title: "Always-on social for big brands",
        body: "Five years keeping Yazoo in the feed, with trend-led content and tiny boosting budgets.",
      },
      {
        title: "Sales and customer films",
        body: "Connect to Grow films that take Pedigree and Dreamies plans to every market, sales team and retailer.",
      },
      {
        title: "Retail media and the shelf",
        body: "Walmart, Amazon and Sainsbury’s, with creative built for the product page.",
      },
      {
        title: "Seasonal peaks",
        body: "Christmas, Valentine’s and Black Friday, planned from August and reported every week.",
      },
    ],
    stack: {
      label: "Brands",
      line: "Mars Petcare (Pedigree, Dreamies, Cesar), Mars Wrigley (Extra), Fortnum & Mason, Yazoo, THIS, Harken Sweets, Fielden and Shandy Shack.",
    },
    caseSlugs: ["fortnum-mason", "pedigree", "extra-refreshers", "yazoo", "fielden", "harken-sweets"],
    faqs: [
      {
        q: "What does a CPG marketing agency do?",
        a: "It helps consumer packaged goods brands sell more of the products people buy often: food, drink, pet care and household goods. That covers launches, social, retail media, shopper marketing and the films that sell plans to retailers.",
      },
      {
        q: "Which CPG brands has 2PT worked with?",
        a: "Mars Petcare (Pedigree, Dreamies, Cesar), Mars Wrigley (Extra), Fortnum & Mason, FrieslandCampina’s Yazoo, THIS, Harken Sweets, Fielden whisky and Shandy Shack.",
      },
      {
        q: "Can 2PT launch a new food or drink product?",
        a: "Yes. We launched Extra Refreshers in Ireland to 300,000 more people than forecast, and Fielden whisky to 5,610 sign-ups at about $1 a lead.",
      },
      {
        q: "Do you work on pet care brands?",
        a: "Yes, a lot. We make Mars Petcare’s Connect to Grow films for Pedigree and Dreamies, the Cesar and Tripadvisor partnership film, and we rebuilt growth for Barker Beds.",
      },
      {
        q: "Do you handle retail media for CPG brands?",
        a: "Yes. Walmart Connect and Amazon Ads for Harken Sweets, and Sainsbury’s Nectar360 for Shandy Shack, with the creative made by the same team.",
      },
      {
        q: "How do you prove CPG marketing is working?",
        a: "We agree the number before we start, like revenue, ROAS, leads or reach against forecast, and report against it every week. For Fortnum & Mason that was $4.3M of Christmas revenue from paid social.",
      },
    ],
    services: ["media", "creative", "strategy"],
  },
  {
    slug: "paid-social-agency",
    name: "Paid social agency",
    title: "Paid social agency for Meta and TikTok",
    description:
      "2PT is a paid social agency for Meta and TikTok. 22.4x retargeting ROAS for Fortnum & Mason, $1.02 leads for Fielden. Creative and media in one team.",
    h1: ["A paid social agency", "that makes its own creative."],
    intro:
      "Paid social works when the creative and the media are planned together. We make the films, statics and reactive content, run them on Meta and TikTok, and optimise every week. When something pulls ahead, we make more of it.",
    stats: [
      { value: "22.4x", label: "ROAS on Christmas retargeting for Fortnum & Mason", caseSlug: "fortnum-mason" },
      { value: "$1.02", label: "Cost per lead for Fielden, 92% below the category benchmark", caseSlug: "fielden" },
      { value: "+733%", label: "Engagement on reactive content for Extra after new placements", caseSlug: "extra-refreshers" },
    ],
    capabilities: [
      {
        title: "Full-funnel Meta",
        body: "Video for attention, dynamic prospecting and retargeting to close. Built like the Fortnum’s Christmas engine.",
      },
      {
        title: "TikTok that feels native",
        body: "Trend-led content and small, smart boosts. One Yazoo boost of $317 drove 194K views.",
      },
      {
        title: "Lead generation",
        body: "Launch databases built fast. Fielden hit 5,610 sign-ups, 28 times the conservative forecast.",
      },
      {
        title: "Creative made for the feed",
        body: "Films, statics and reactive content, cut for each placement and tested against each other.",
      },
      {
        title: "Weekly optimisation and reporting",
        body: "Spend moves to what works every week, and the report says why.",
      },
    ],
    stack: {
      label: "Platforms",
      line: "Meta (Facebook and Instagram) and TikTok, run alongside Google search and retail media when the plan needs it.",
    },
    caseSlugs: ["fortnum-mason", "barker-beds", "fielden", "extra-refreshers", "yazoo", "this"],
    faqs: [
      {
        q: "What does a paid social agency do?",
        a: "It plans, buys, creates and optimises ads on social platforms like Facebook, Instagram and TikTok. At 2PT the same team makes the creative and runs the media, so both improve together.",
      },
      {
        q: "Which platforms does 2PT run?",
        a: "Meta (Facebook and Instagram) and TikTok, often alongside Google search and Amazon. For Barker Beds we rebuilt Google, Meta and Amazon together and reached a 3.99 ROAS.",
      },
      {
        q: "What results has 2PT delivered on paid social?",
        a: "$4.3M of Christmas revenue and a 22.4x retargeting ROAS for Fortnum & Mason, 5,610 leads at $1.02 each for Fielden, and 300,000 more people reached than forecast for Extra Refreshers.",
      },
      {
        q: "Do you make the social creative?",
        a: "Yes. Films, statics and reactive content are made in house and cut for each placement. When a piece of content pulls ahead, we give it more placements and make more like it.",
      },
      {
        q: "Does paid social work on a small budget?",
        a: "It can. One Yazoo TikTok boost of $317 drove 194K views at a $1.66 CPM. Small budgets work when the content is native and the targeting is tight.",
      },
      {
        q: "How do you report on paid social?",
        a: "Weekly, against the number agreed at the start: revenue, ROAS, leads or reach. Spend moves to what is working, and the report says why.",
      },
    ],
    services: ["media", "creative"],
  },
]

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug)
