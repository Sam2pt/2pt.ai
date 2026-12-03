/**
 * lib/services — the six disciplines, as a routed set.
 *
 * Imported by:
 *   • app/services/page.tsx          — hub grid
 *   • app/services/[slug]/page.tsx   — discipline detail
 *   • components/sections/services-section.tsx — homepage tease
 *   • app/sitemap.ts                 — route registration
 *   • components/ui/floating-nav.tsx — nav index
 *
 * Shape is intentionally agency-literal: a reader scanning /services should
 * feel they are reading the capability sheet of an integrated marketing firm,
 * with AI engineering as the delivery method rather than the brand noise.
 */

export type Service = {
  slug: string
  index: string
  name: string
  /** Short agency-style descriptor. Shown next to name on hub cards. */
  tagline: string
  /** One-sentence what-we-do, in plain English. 12–18 words. */
  lead: string
  /** Long-form intro for the detail page. ~90 words. */
  intro: string
  /** Capability lines on the detail page. 5–7 entries. */
  capabilities: { title: string; body: string }[]
  /** Example engagements to cite. Slugs from lib/cases.ts. */
  cases: string[]
  /** Visual accent for the hub card. */
  accent: "green" | "cyan" | "violet" | "amber" | "rose" | "slate"
}

export const SERVICES: Service[] = [
  {
    slug: "strategy",
    index: "01",
    name: "Strategy",
    tagline: "The plan, the priorities, and what ships first.",
    lead: "Where the brand is going, where the function should sit, and what to ship first.",
    intro:
      "A diagnostic of the marketing function and a roadmap the CFO can read. We map the stack, surface the real problems, and decide what to automate, what to augment, and what to leave alone. Strategy is not a 90-slide deck here. It is a prioritised build plan with named owners, deadlines, and the production system each phase ships.",
    capabilities: [
      {
        title: "Audience and market diagnostic",
        body: "A proper read on who buys, who doesn't, and what the category looks like from the outside.",
      },
      {
        title: "Operating model and roadmap",
        body: "Who does what inside the marketing function, what ships first, and how the team runs it.",
      },
      {
        title: "Measurement and growth framework",
        body: "The handful of numbers that matter. Reporting the CFO reads, not the vanity dashboard.",
      },
      {
        title: "Agency and vendor consolidation",
        body: "Fewer partners, cleaner contracts, tighter ownership. Often the quickest P&L win.",
      },
      {
        title: "Internal team shape and training",
        body: "The structure the function needs to run what we build. People, not just software.",
      },
    ],
    cases: ["yamaha", "barker-beds"],
    accent: "slate",
  },
  {
    slug: "creative",
    index: "02",
    name: "Creative",
    tagline: "A craft team with a modern production line.",
    lead: "Campaign ideas, content systems and generative variants, scored before they ship.",
    intro:
      "A creative department built for the volume AI makes possible, run by people who still care about the idea. We write the campaign, build the variant engine, and score every output against brand fit and predicted response before it leaves the studio. The team is senior. The pipeline is modern. The craft is the point.",
    capabilities: [
      {
        title: "Campaign concept and creative platform",
        body: "The one idea the year hangs off, and the executions that carry it across channel.",
      },
      {
        title: "Generative variant pipelines",
        body: "Hundreds of variants from one hero concept, across aspect ratios, formats, and markets.",
      },
      {
        title: "Pre-flight creative scoring",
        body: "Every variant scored on hook strength, brand fit and predicted CTR before media touches it.",
      },
      {
        title: "Retail media creative",
        body: "Amazon, Walmart, Instacart. The shelf is the ad. Built for the platforms, not retrofitted.",
      },
      {
        title: "Brand compliance at variant scale",
        body: "Six checks on every file: claims, tone, legal, PII, image safety, sentiment. Auditable.",
      },
    ],
    cases: ["dreamies", "harken-sweets"],
    accent: "amber",
  },
  {
    slug: "media",
    index: "03",
    name: "Media",
    tagline: "Retail, paid, and AI search as one plan.",
    lead: "Retail media, paid search and social, and GEO, planned and bid together.",
    intro:
      "Enterprise media planning built for a world where Amazon and Walmart matter more than TV, paid search sits alongside AI answers, and a bidding system runs 24/7. We plan the whole spend, build the agent that moves it, and tune the creative and keyword layer as it learns. One operator, one plan, one place the number lands.",
    capabilities: [
      {
        title: "Retail media across the networks",
        body: "Amazon, Walmart, Instacart, Kroger. Bidding, placement, storefront, and reporting.",
      },
      {
        title: "Paid search, social and programmatic",
        body: "Performance Max, Advantage+, broad by default. The modern bidding stack, tuned.",
      },
      {
        title: "GEO and answer-engine optimisation",
        body: "What ChatGPT, Claude, Perplexity and Google AI Overviews cite when a shopper asks.",
      },
      {
        title: "Always-on bidding agents",
        body: "A spend trader that runs between humans, on rules the team controls and can switch off.",
      },
      {
        title: "Full-funnel measurement",
        body: "What actually lifted sales. Incrementality, MMM and the P&L, read together.",
      },
    ],
    cases: ["harken-sweets", "barker-beds", "yamaha"],
    accent: "cyan",
  },
  {
    slug: "brand",
    index: "04",
    name: "Brand",
    tagline: "Voice, compliance and localisation at volume.",
    lead: "The brand voice and the guardrails that keep it coherent at generative volume.",
    intro:
      "The AI stack makes it possible to ship a hundred variants a week. The brand stack has to keep up. We build the voice, the claims library, the legal workflow and the market-by-market localisation pipeline so output stays on-brand without a human eyeballing every file. Brand operations built for that volume, by people who have run global brand teams.",
    capabilities: [
      {
        title: "Brand voice and tone systems",
        body: "A codified voice, with examples, so a model trained on it does not drift.",
      },
      {
        title: "Claims, legal and regulatory review",
        body: "Automated first pass, human sign-off. Problems caught before a file goes live.",
      },
      {
        title: "Market-by-market localisation",
        body: "Not translation. The brand expressed in each market's idiom, at each market's pace.",
      },
      {
        title: "Brand monitoring and GEO",
        body: "What AI engines say about the brand. Where they send shoppers instead. Fixed at source.",
      },
      {
        title: "Visual identity systems for scale",
        body: "The toolkit a generative pipeline needs so every output looks like the brand.",
      },
    ],
    cases: ["yamaha", "dreamies"],
    accent: "rose",
  },
  {
    slug: "customer-intelligence",
    index: "05",
    name: "Customer intelligence",
    tagline: "Cohort, retention, portfolio learning.",
    lead: "The customer view the CMO and CGO actually get to use, and the agents that act on it.",
    intro:
      "Every cohort scored on growth, share and trend in real time. Hot segments get more spend, cooling ones get diagnosed before they break. We sit on top of the CDP, CRM and retail-media stack with no rip-and-replace, and we give the leadership team one view across every brand in the portfolio. Shared learnings where it helps, separated where it doesn't.",
    capabilities: [
      {
        title: "Cohort growth and retention scoring",
        body: "Every segment, every week. Growth, share, trend, and the reason behind each move.",
      },
      {
        title: "Portfolio and shared-brand learning",
        body: "One tenant learns, every tenant benefits. Carefully, with explicit rules on what crosses.",
      },
      {
        title: "Segmentation inside the CDP",
        body: "Audiences built once, pushed to every activation surface. No audience drift.",
      },
      {
        title: "Lifetime value and retention plays",
        body: "The post-purchase surface that turns first-time buyers into second and third orders.",
      },
      {
        title: "Customer intelligence dashboards",
        body: "A leadership view the exec team actually opens. Boring on purpose. Numbers that move.",
      },
    ],
    cases: ["declaration-partners", "barker-beds"],
    accent: "violet",
  },
  {
    slug: "technology",
    index: "06",
    name: "Technology",
    tagline: "The integrations and agent systems underneath.",
    lead: "Platform integration, custom tooling, and the agent systems that make the rest real.",
    intro:
      "The software layer. We build the integrations that connect the CDP to retail media to creative to the brand stack, and we build the agents that run between them. Production AI, deployed inside the client's environment, owned by the client at the end. We are an Anthropic Claude Partner, and Claude is the foundation model layer. No lock-in, no agency-hours trap.",
    capabilities: [
      {
        title: "Platform integration",
        body: "CDP, CRM, retail media, attribution, creative, legal. Wired into one operating surface.",
      },
      {
        title: "Custom internal tooling",
        body: "The apps the marketing team opens every day. Built for the brief, owned by the client.",
      },
      {
        title: "Agent systems for marketing",
        body: "Bidding, scoring, monitoring, compliance. Agents that act, with human controls.",
      },
      {
        title: "Production AI, handed over",
        body: "Nothing we build is rented. The IP ships to the client at the end of the engagement.",
      },
      {
        title: "Anthropic Claude Partner Network",
        body: "Claude as the foundation layer. Access, co-engineering, and the partner roadmap.",
      },
    ],
    cases: ["declaration-partners", "harken-sweets", "yamaha"],
    accent: "green",
  },
]

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}
