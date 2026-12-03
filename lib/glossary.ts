/**
 * lib/glossary. Single source of truth for the glossary corpus.
 *
 * Imported by app/layout.tsx (DefinedTermSet JSON-LD) and
 * app/glossary/page.tsx (the visible page). Each entry opens with a
 * general, citable definition, then at most one line on how 2pt works.
 * Keep `id` values stable: they are the public anchors and schema @ids.
 */

export type GlossaryTerm = {
  id: string
  term: string
  shortDef: string // ~20 words, used in the JSON-LD description
  longDef: string // ~60-120 words, used on the page
  alsoKnownAs?: string[]
  relatedTerms?: string[]
  group: GlossaryGroup
}

export type GlossaryGroup = "The studio" | "The disciplines" | "The systems" | "Studio tools"

export const GLOSSARY_GROUPS: GlossaryGroup[] = [
  "The studio",
  "The disciplines",
  "The systems",
  "Studio tools",
]

export const GLOSSARY: GlossaryTerm[] = [
  // ───────────────────────────── The studio ─────────────────────────────
  {
    id: "integrated-innovation-studio",
    group: "The studio",
    term: "Integrated innovation studio",
    shortDef:
      "A studio that runs strategy, creative, media and technology as one team, from the brief to the product in market.",
    longDef:
      "An integrated innovation studio is a single team that covers strategy, creative, media, brand, customer intelligence and technology under one roof. It replaces the relay race between a strategy consultancy, a creative agency, a media agency and a systems integrator, where each handover loses context and time. The work is judged on what reaches the market and what it does there. Two Point Technologies describes itself as the integrated innovation studio for the intelligent age.",
    alsoKnownAs: ["Innovation studio", "Integrated studio"],
    relatedTerms: ["market-activation", "brief-to-in-market", "owned-systems"],
  },
  {
    id: "market-activation",
    group: "The studio",
    term: "Market activation",
    shortDef:
      "The work of turning a product, brand or proposition into something live in market, with demand behind it.",
    longDef:
      "Market activation is the set of activities that takes a product, brand or proposition from plan to live market presence. It covers positioning, launch creative, media, retail and shopper presence, the data to measure it, and the systems that keep it running after launch day. Activation is distinct from awareness work because it is judged on movement: trial, sales, share and retention. It is the core remit of an integrated innovation studio.",
    alsoKnownAs: ["Activation", "Launch activation", "Go-to-market activation"],
    relatedTerms: ["go-to-market", "brief-to-in-market", "shopper-marketing"],
  },
  {
    id: "brief-to-in-market",
    group: "The studio",
    term: "Brief to in-market",
    shortDef:
      "An engagement scope that starts at the brief and ends with the work live and performing, run by one team.",
    longDef:
      "Brief to in-market describes an engagement that one team carries from the written brief all the way to live work in market. Strategy, creative, media and the technology underneath sit inside the same scope, so nothing is lost between a plan and its execution. The scope ends when the work is live, measured and handed to the client team that will run it. It is how 2pt structures every engagement.",
    alsoKnownAs: ["End-to-end delivery", "Zero to in-market"],
    relatedTerms: ["integrated-innovation-studio", "critical-four", "owned-systems"],
  },
  {
    id: "go-to-market",
    group: "The studio",
    term: "Go-to-market (GTM)",
    shortDef:
      "The plan for how a product reaches its buyers. Who it is for, what it promises, where it sells and how it is priced.",
    longDef:
      "A go-to-market strategy is the plan for how a product or service reaches the people who will buy it. It defines the target audience, the proposition, the channels and retailers, pricing, launch sequencing and the measures of success. A strong GTM plan is specific enough that creative, media and sales teams can act on it without reinterpreting it. Market activation is the execution of that plan.",
    alsoKnownAs: ["GTM", "GTM strategy", "Launch strategy"],
    relatedTerms: ["market-activation", "measurement-framework"],
  },
  {
    id: "critical-four",
    group: "The studio",
    term: "The Critical Four",
    shortDef:
      "2pt's four-phase method. Discover, Define, Design, Deploy. One process from kick-off to shipped and owned.",
    longDef:
      "The Critical Four is the method 2pt runs on every engagement. Discover audits the function, the stack and the market. Define writes the brief, the measurement framework and a build plan the CFO can read. Design builds the creative, media, brand work and software together in one mixed team. Deploy ships it live, runs it alongside the client team, then hands it over. The method stays fixed. The tools inside it change as better ones arrive.",
    alsoKnownAs: ["Discover, Define, Design, Deploy"],
    relatedTerms: ["brief-to-in-market", "measurement-framework", "owned-systems"],
  },
  {
    id: "owned-systems",
    group: "The studio",
    term: "Owned systems",
    shortDef:
      "Marketing tools, data and workflows the brand owns and operates itself, rather than rents from a vendor or agency.",
    longDef:
      "An owned system is a piece of marketing infrastructure, such as a creative pipeline, a bidding tool, a dashboard or a customer data model, that the brand owns outright and its own team operates. The alternative is a rented system: a subscription or an agency-run tool the brand cannot change or take with it. Owned systems keep the data, the IP and the learning inside the business. Every 2pt engagement ends with the client owning what was built.",
    alsoKnownAs: ["Owned marketing infrastructure", "Client-owned systems"],
    relatedTerms: ["brief-to-in-market", "production-ai"],
  },

  // ─────────────────────────── The disciplines ──────────────────────────
  {
    id: "creative-system",
    group: "The disciplines",
    term: "Creative system",
    shortDef:
      "A repeatable way of producing creative at volume. Shared ideas, templates and production rules that many outputs come from.",
    longDef:
      "A creative system is the set of ideas, templates, production rules and review steps that lets a brand produce many pieces of creative from one platform. It exists because modern feeds and retail surfaces reward variety and volume, and a single hero asset no longer covers every audience and format. A good creative system keeps the idea consistent while varying the reasons to buy, the formats and the audiences. It is designed once and used every week.",
    alsoKnownAs: ["Creative platform", "Modular creative", "Content system"],
    relatedTerms: ["creative-scoring-ai", "brand-compliance-ai"],
  },
  {
    id: "creative-scoring-ai",
    group: "The disciplines",
    term: "Creative scoring",
    shortDef:
      "Rating each creative variant against brand fit and predicted performance before it is put in front of an audience.",
    longDef:
      "Creative scoring is the practice of rating every creative variant against a fixed set of criteria, typically brand fit, hook strength and predicted response, before it goes live. Variants above a threshold run. The rest are reworked or dropped. Scoring turns creative review from an occasional meeting into a continuous step in production, and gives teams a shared language for what good looks like. It can be done by people, by models, or by both.",
    alsoKnownAs: ["Pre-flight creative testing", "Creative pre-testing"],
    relatedTerms: ["creative-system", "brand-compliance-ai"],
  },
  {
    id: "brand-compliance-ai",
    group: "The disciplines",
    term: "Brand compliance",
    shortDef:
      "Checking every piece of output against brand voice, claims and regulatory rules before it ships.",
    longDef:
      "Brand compliance is the process of checking marketing output against a brand's voice, visual identity, approved claims and the regulatory rules of each market before it is published. At low volume it is a manual legal and brand review. At the volumes modern creative systems produce, it needs to be built into production, with market-specific rules and an audit trail, so problems are caught before a file goes live rather than after.",
    alsoKnownAs: ["Brand governance", "Claims review", "Brand safety review"],
    relatedTerms: ["creative-system", "creative-scoring-ai"],
  },
  {
    id: "retail-media-ai",
    group: "The disciplines",
    term: "Retail media",
    shortDef:
      "Advertising sold by retailers on their own sites, apps and stores, such as Amazon Ads and Walmart Connect.",
    longDef:
      "Retail media is advertising bought from retailers and placed on their own properties: search results, product pages, apps, in-store screens and their partner networks. Examples include Amazon Ads, Walmart Connect, Instacart Ads, Target Roundel and Kroger Precision Marketing. Because the ad sits next to the purchase, retail media closes the gap between seeing a product and buying it. It rewards specific product creative and constant optimisation of bids and placements.",
    alsoKnownAs: ["Retail media networks", "RMN", "Commerce media"],
    relatedTerms: ["shopper-marketing", "agentic-ai-marketing", "incrementality"],
  },
  {
    id: "shopper-marketing",
    group: "The disciplines",
    term: "Shopper marketing",
    shortDef:
      "Marketing aimed at people at the point of purchase, in store or online, to influence what goes in the basket.",
    longDef:
      "Shopper marketing is marketing aimed at people while they are shopping, in a physical store, on a retailer's site or in a delivery app. It covers packaging, shelf and display, promotions, product pages, ratings and retail media. Its job is to win the moment of choice, so it depends on knowing how the category is shopped and working closely with each retailer. It is a core part of market activation for consumer brands.",
    alsoKnownAs: ["Point-of-purchase marketing", "Path-to-purchase marketing"],
    relatedTerms: ["retail-media-ai", "market-activation"],
  },
  {
    id: "geo-generative-engine-optimization",
    group: "The disciplines",
    term: "GEO (generative engine optimisation)",
    shortDef:
      "Structuring content and data so a brand is found and cited in AI answers from ChatGPT, Claude, Perplexity and Google.",
    longDef:
      "Generative engine optimisation is the practice of structuring a brand's content, product data, schema and third-party citations so that AI answer engines select and cite it. These include ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews. Traditional SEO aims for a ranking in a list of links. GEO aims for a mention in the answer itself. It is also called answer-engine optimisation (AEO).",
    alsoKnownAs: ["AEO", "Answer-engine optimisation", "AI search optimisation", "LLM SEO"],
    relatedTerms: ["chedder", "customer-intelligence"],
  },
  {
    id: "customer-intelligence",
    group: "The disciplines",
    term: "Customer intelligence",
    shortDef:
      "The data, models and reporting that show who a brand's customers are, how they behave and where growth comes from.",
    longDef:
      "Customer intelligence is the combination of data, models and reporting that explains who a brand's customers are, how they buy, why they stay or leave, and which groups drive growth. It typically draws on commerce, CRM, retail media and research data. Good customer intelligence is used by the people who make decisions, not just produced for them, so it is framed differently for marketers, founders and boards.",
    alsoKnownAs: ["Customer insight", "Customer analytics"],
    relatedTerms: ["audience-segment-ai", "cross-brand-learning", "lumen"],
  },
  {
    id: "audience-segment-ai",
    group: "The disciplines",
    term: "Audience segmentation",
    shortDef:
      "Grouping customers into cohorts by behaviour and value, and tracking which cohorts are growing or cooling.",
    longDef:
      "Audience segmentation divides customers and prospects into groups that share behaviour, value or needs, so each group can be reached with the right message and budget. Modern segmentation is continuous rather than annual. Cohorts are scored on growth, share and trend, so spend can follow the segments that are growing and problems in cooling segments are spotted early.",
    alsoKnownAs: ["Cohort analysis", "Segmentation"],
    relatedTerms: ["customer-intelligence", "incrementality"],
  },
  {
    id: "cross-brand-learning",
    group: "The disciplines",
    term: "Cross-brand learning",
    shortDef:
      "Opt-in sharing of proven plays across a portfolio of brands, without sharing the underlying customer data.",
    longDef:
      "Cross-brand learning is a way for a group of brands, such as a venture portfolio or a multi-brand company, to share what works. When one brand proves something through a test, it can choose to share the play with the group. Sister brands with a similar audience then see it as a suggestion. The customer data stays with each brand. Only the plays a brand chose to share are visible to the others.",
    alsoKnownAs: ["Portfolio learning", "Shared learning"],
    relatedTerms: ["customer-intelligence", "lumen"],
  },
  {
    id: "measurement-framework",
    group: "The disciplines",
    term: "Measurement framework",
    shortDef:
      "The agreed set of metrics, methods and targets used to judge whether marketing worked, written before launch.",
    longDef:
      "A measurement framework is the written agreement on how marketing will be judged. It names the business outcomes that matter, the metrics that track them, the methods used to attribute results (such as incrementality testing or marketing mix modelling) and the targets. Writing it before launch stops results from being reinterpreted afterwards. In 2pt's method it is produced in the Define phase, alongside the brief.",
    alsoKnownAs: ["Measurement plan", "KPI framework"],
    relatedTerms: ["incrementality", "critical-four", "go-to-market"],
  },
  {
    id: "incrementality",
    group: "The disciplines",
    term: "Incrementality",
    shortDef:
      "The extra sales or outcomes caused by marketing, measured against what would have happened without it.",
    longDef:
      "Incrementality is the part of an outcome that marketing actually caused. It is measured by comparing a group exposed to the marketing with a similar group that was not, through holdout tests, geo tests or matched controls. Attribution reports which touchpoints were present before a sale. Incrementality asks whether the sale would have happened anyway. It is the most reliable answer to whether spend is working.",
    alsoKnownAs: ["Incremental lift", "Lift testing"],
    relatedTerms: ["measurement-framework", "retail-media-ai"],
  },

  // ───────────────────────────── The systems ────────────────────────────
  {
    id: "agentic-ai-marketing",
    group: "The systems",
    term: "Agentic systems",
    shortDef:
      "Software agents that carry out marketing tasks, such as adjusting bids or checking creative, under human supervision.",
    longDef:
      "An agentic system is software that takes actions rather than only answering questions. In marketing that can mean adjusting bids, scoring creative variants, flagging brand issues, moving budget between campaigns or watching audience segments. Agents work inside the platforms where those decisions are made and run continuously. People set the rules, review the work and stay accountable for the outcome.",
    alsoKnownAs: ["Agentic AI for marketing", "Marketing agents", "AI agents"],
    relatedTerms: ["production-ai", "retail-media-ai", "creative-scoring-ai"],
  },
  {
    id: "production-ai",
    group: "The systems",
    term: "Production AI",
    shortDef:
      "AI software running live inside real workflows, with real users and real spend. Not a pilot or a demo.",
    longDef:
      "Production AI is AI software running inside a business's real workflows, with real users, real spend and real consequences. It is distinct from a pilot, which is a limited test, a proof of concept, which works in isolation, and a slide deck, which describes intent. Getting to production means integration, monitoring, security and a team ready to run it. 2pt only counts work as done when it is in production.",
    relatedTerms: ["agentic-ai-marketing", "owned-systems"],
  },
  {
    id: "forward-deployed-engineer",
    group: "The systems",
    term: "Forward-deployed engineer (FDE)",
    shortDef:
      "An engineer who works inside a client's environment, building software against the client's real systems and problems.",
    longDef:
      "A forward-deployed engineer works inside the client's environment with access to its systems, data and people, building software for one specific operational problem. The model trades product breadth for depth: one system, closely integrated, built around how that business actually works. The term was popularised by Palantir and is now common among AI services firms. 2pt staffs engagements with mixed teams of marketers, creatives and forward-deployed engineers.",
    alsoKnownAs: ["FDE", "Embedded engineer", "Solutions engineer"],
    relatedTerms: ["production-ai", "owned-systems"],
  },
  {
    id: "claude-partner-network",
    group: "The systems",
    term: "Anthropic Claude Partner Network",
    shortDef:
      "Anthropic's programme for services firms that build on its Claude models for clients.",
    longDef:
      "The Anthropic Claude Partner Network is Anthropic's programme for services firms that design and build systems on Claude models for their clients. Partners work with Anthropic on access, engineering support and enterprise engagements. Two Point Technologies is a member of the network and uses Claude as the model layer in the agentic systems it builds for clients.",
    alsoKnownAs: ["Claude partners", "Anthropic partners"],
    relatedTerms: ["agentic-ai-marketing", "production-ai"],
  },

  // ───────────────────────────── Studio tools ───────────────────────────
  {
    id: "chedder",
    group: "Studio tools",
    term: "Chedder",
    shortDef:
      "2pt's GEO audit for consumer brands, live at chedder.2pt.ai. Shows where AI answers mention a brand and where they send shoppers instead.",
    longDef:
      "Chedder is a GEO audit tool built by Two Point Technologies and live at chedder.2pt.ai. It runs the questions shoppers ask ChatGPT, Perplexity and Google about a category, then shows whether the brand appears in the answer, which competitors appear instead, and the content and schema changes that would close each gap. It is built for direct-to-consumer and consumer brands.",
    alsoKnownAs: ["GEO audit", "AEO audit", "AI search audit"],
    relatedTerms: ["geo-generative-engine-optimization", "lumen", "conduit"],
  },
  {
    id: "lumen",
    group: "Studio tools",
    term: "Lumen",
    shortDef:
      "2pt's customer intelligence platform for portfolios. One shared customer model, with a native view for each brand.",
    longDef:
      "Lumen is a customer intelligence platform built by Two Point Technologies. It gives every brand in a portfolio a deep view of its own customers, covering cohorts, lifetime value, funnel drop-off, creative response and retention, inside a view built for that brand's team. It sits on top of each brand's existing commerce, CRM and retail media stack. Brands can opt in to share proven plays with the rest of the portfolio while keeping their data private.",
    alsoKnownAs: ["Customer intelligence platform", "Portfolio intelligence platform"],
    relatedTerms: ["customer-intelligence", "cross-brand-learning", "chedder"],
  },
  {
    id: "conduit",
    group: "Studio tools",
    term: "Conduit",
    shortDef:
      "2pt's marketing operations wiring. Connects Slack, Monday, CRM, retail media and creative pipelines into one workflow.",
    longDef:
      "Conduit is a marketing operations integration built by Two Point Technologies. It connects the tools a marketing team already uses, such as Slack, Monday, the CRM, retail media platforms and creative pipelines, into one set of pre-built workflows. Briefs, approvals, alerts and bid changes are routed to the place where the decision gets made, so less work is lost between tools.",
    alsoKnownAs: ["Marketing ops integration", "Workflow integration"],
    relatedTerms: ["owned-systems", "agentic-ai-marketing"],
  },
]

export const GLOSSARY_BY_ID = new Map(GLOSSARY.map((t) => [t.id, t]))
