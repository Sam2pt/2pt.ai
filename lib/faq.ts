/**
 * lib/faq. Single source of truth for the FAQ corpus.
 *
 * Imported by app/layout.tsx (site-wide FAQPage JSON-LD) and app/faq/page.tsx
 * (the visible page). Every answer must stand alone: search engines and AI
 * assistants quote single answers out of context.
 */

export type FAQItem = {
  id: string
  category: "studio" | "activation" | "engagement" | "capability" | "about"
  question: string
  answer: string
}

export const FAQ: FAQItem[] = [
  // ─────── The studio ───────
  {
    id: "what-is-two-point-technologies",
    category: "studio",
    question: "What is Two Point Technologies?",
    answer:
      "Two Point Technologies (2PT) is the integrated innovation studio for the intelligent age. We take brands from brief to in-market across five disciplines: strategy, creative, media and performance, customer intelligence and technology. Marketers, creatives and engineers work as one studio across New York and London. The client owns what we build.",
  },
  {
    id: "what-is-an-integrated-innovation-studio",
    category: "studio",
    question: "What is an integrated innovation studio?",
    answer:
      "An integrated innovation studio puts strategy, creative, media and engineering in one team, working on one brief. The thinking and the making happen together, so nothing is lost in a handoff between agencies. At 2PT the output is work in market plus the systems that keep it running, and the client owns both.",
  },
  {
    id: "vs-traditional-agency",
    category: "studio",
    question: "How is 2PT different from a traditional marketing agency?",
    answer:
      "Traditional agencies sell hours and output. 2PT treats marketing like a capital investment. We build the campaign and the systems underneath it, the client owns both, and their team can run them without us. No media rebates. No subscription lock-in. No agency-of-record dependency.",
  },
  {
    id: "vs-consultancy",
    category: "studio",
    question: "How is 2PT different from a consultancy?",
    answer:
      "A consultancy writes the plan. 2PT writes the plan and ships it. Strategy and delivery sit in the same engagement with the same people, so the recommendation and the work in market are one piece of work, not two.",
  },
  {
    id: "where-does-ai-fit",
    category: "studio",
    question: "Where does AI fit into what 2PT does?",
    answer:
      "AI is part of how the work gets built, not the thing we sell. We use it to produce creative at volume, check work before it ships, run bidding and monitoring systems, and build tools for marketing teams. Claude, from Anthropic, is our foundation model layer. The goal is better marketing in market, faster.",
  },
  {
    id: "anthropic-claude-partner-network",
    category: "studio",
    question: "What is the Anthropic Claude Partner Network?",
    answer:
      "The Anthropic Claude Partner Network is Anthropic's programme for services firms that build with its Claude models. Two Point Technologies is a member. Claude is the foundation model layer in the systems we build for clients.",
  },

  // ─────── Market activation ───────
  {
    id: "what-is-market-activation",
    category: "activation",
    question: "What is market activation?",
    answer:
      "Market activation is everything it takes to get a product, brand or proposition from brief to in-market and selling. Positioning, the launch plan, creative, media, retail and the measurement that proves it worked. 2PT runs market activation end to end as one studio.",
  },
  {
    id: "launch-a-new-product",
    category: "activation",
    question: "Can 2PT launch a new product or brand?",
    answer:
      "Yes. A launch runs through four phases: Discover, Define, Design, Deploy. We work out who the product is for and why it wins, write the brief and measurement plan, build the creative, media and any software it needs, then take it live. Harken Sweets is an example: a new brand that won shelf on Walmart.",
  },
  {
    id: "work-with-in-house-and-agencies",
    category: "activation",
    question: "Does 2PT work alongside in-house teams and other agencies?",
    answer:
      "Yes. Most clients have an in-house team and often other agencies. We plug into the team that exists, take on the disciplines that need doing, and leave the systems with the people who will run them. We can lead the whole programme or own a single discipline.",
  },
  {
    id: "who-is-2pt-for",
    category: "activation",
    question: "Who does 2PT work with?",
    answer:
      "Marketing leaders responsible for growth: CMOs, heads of DTC, heads of retail and ecommerce, and brand portfolio owners. Clients range from global groups such as Mars and Yamaha to founder-led brands such as Barker Beds and Harken Sweets.",
  },
  {
    id: "marketing-as-capital-investment",
    category: "activation",
    question: "What does it mean to treat marketing like a capital investment?",
    answer:
      "Most marketing spend disappears when the campaign ends. A capital investment leaves something behind. 2PT builds work and systems the client owns: creative systems, measurement, customer data and tools. Each campaign leaves the next one better equipped.",
  },

  // ─────── Working with us ───────
  {
    id: "engagement-model",
    category: "engagement",
    question: "How does an engagement with 2PT work?",
    answer:
      "Every engagement runs through the same four phases. Discover (weeks 1 to 2): we audit the function, the stack and the market. Define (weeks 2 to 4): we write the brief, the measurement model and a build plan the CFO can read. Design (weeks 4 to 10): creative, media and software, built by a mixed pod inside the client's stack. Deploy (week 10 onwards): we ship it live, run it with the client, then hand it over.",
  },
  {
    id: "how-long",
    category: "engagement",
    question: "How long does it take to get work in market?",
    answer:
      "The first work typically goes live around week ten. Discover takes one to two weeks, Define two to four, and Design runs from week four to week ten. Deploy continues from there for as long as the client wants us running it alongside their team.",
  },
  {
    id: "how-much-does-it-cost",
    category: "engagement",
    question: "How much does 2PT cost?",
    answer:
      "Engagements are fixed fee and scoped to the work, not billed by the hour. Price depends on how many disciplines are involved, the complexity of the client's stack and how long we run things after launch. Single-discipline projects start in the low six figures. The client owns what we build.",
  },
  {
    id: "one-discipline",
    category: "engagement",
    question: "Can we hire 2PT for a single discipline?",
    answer:
      "Yes. Five disciplines, one studio. Clients can pick one, such as media and performance or customer intelligence, or run all five together. The method is the same either way.",
  },
  {
    id: "who-owns-ip",
    category: "engagement",
    question: "Who owns the work and systems 2PT builds?",
    answer:
      "The client. Creative, systems, data and code are built inside the client's stack and belong to the client. At handover we document everything and train the team that will run it. There is no subscription lock-in and no agency-of-record dependency.",
  },
  {
    id: "how-to-evaluate",
    category: "engagement",
    question: "How should we evaluate a studio like 2PT?",
    answer:
      "Ask four questions. What will we own at the end? Which of our systems will the work plug into? Who, by name, will actually do the work? What number is the engagement measured against? If a partner cannot answer all four plainly, you are buying hours, not outcomes.",
  },
  {
    id: "how-is-success-measured",
    category: "engagement",
    question: "How does 2PT measure success?",
    answer:
      "Against the number agreed in the Define phase. It might be revenue, share of shelf, cost per acquisition or organic reach. We report what moved the P&L, then check it against the bank statement.",
  },

  // ─────── Disciplines and capability ───────
  {
    id: "disciplines",
    category: "capability",
    question: "What are 2PT's five disciplines?",
    answer:
      "Strategy: the plan to take a product from zero to 100. Creative: campaigns, content and the systems to ship them at pace. Media and performance: retail, paid and AI search, planned and bid together. Customer intelligence: the customer view the leadership team actually uses. Technology: the integrations and agents that make the rest real.",
  },
  {
    id: "retail-media",
    category: "capability",
    question: "Does 2PT run retail media?",
    answer:
      "Yes. Retail media across Amazon, Walmart, Instacart and other retailer networks sits inside media and performance. We plan and buy it, make creative built for the shelf, and can run bidding systems that adjust spend continuously against the client's targets.",
  },
  {
    id: "what-is-geo",
    category: "capability",
    question: "What is GEO (generative engine optimisation)?",
    answer:
      "GEO is the practice of structuring a brand's content, schema and citations so AI assistants such as ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews choose it and cite it. SEO targets the list of links. GEO targets the answer. 2PT plans GEO and SEO together inside media and performance.",
  },
  {
    id: "agentic-ai-marketing",
    category: "capability",
    question: "What is agentic AI in marketing?",
    answer:
      "Agentic AI is software that takes actions instead of only answering questions. In marketing that means systems that adjust bids, score creative, flag brand issues or watch customer segments, working to rules the team sets with people in control. 2PT builds these inside the client's stack as part of the technology discipline.",
  },
  {
    id: "creative-at-volume",
    category: "capability",
    question: "How does 2PT make creative at volume without losing quality?",
    answer:
      "A craft team writes the idea. A production system makes the variants. Every output is checked for brand fit before it ships. Volume comes from more ideas, not more formats: four reasons to buy is four experiments, forty aspect ratios of one ad is still one.",
  },
  {
    id: "brand-compliance",
    category: "capability",
    question: "How does 2PT keep brand and compliance consistent across markets?",
    answer:
      "Every piece of work is checked against brand voice, claims and the rules for each market before it goes live, with a record of what was checked. It sits inside the brand discipline, so problems are caught before a file goes live rather than after.",
  },
  {
    id: "what-is-chedder",
    category: "capability",
    question: "What is Chedder?",
    answer:
      "Chedder is 2PT's GEO audit for DTC brands, live at chedder.2pt.ai. It runs the questions shoppers ask ChatGPT, Perplexity and Google about a category, shows whether the brand appears in the answer and where shoppers are sent instead, and lists the content and schema fixes that close each gap.",
  },
  {
    id: "what-is-lumen",
    category: "capability",
    question: "What is Lumen?",
    answer:
      "Lumen is 2PT's customer intelligence platform, live at lumen.2pt.ai. It scores customer cohorts on growth, share and trend so the segments that are growing earn more spend and the ones that are cooling get looked at early. It sits on top of the client's existing CRM and data, with nothing ripped out.",
  },

  // ─────── About ───────
  {
    id: "where-is-2pt-located",
    category: "about",
    question: "Where is Two Point Technologies based?",
    answer:
      "Two Point Technologies is headquartered in New York (447 Broadway, 2nd Floor, New York, NY 10013), with a studio in London (4th Floor, Silverstream House, 45 Fitzroy Street, Fitzrovia W1T 6EB). The studio was founded in 2017 and has around 30 people across strategy, creative, media, data and engineering.",
  },
  {
    id: "who-founded-2pt",
    category: "about",
    question: "Who founded Two Point Technologies?",
    answer:
      "Sam Gormley founded Two Point Technologies in 2017 and is the CEO. The studio works from New York and London with clients including Mars, Yamaha and Fortnum & Mason.",
  },
  {
    id: "2pt-not-2point-agency",
    category: "about",
    question: "Is 2PT the same as 2POINT Agency?",
    answer:
      "No. 2PT is Two Point Technologies, a creative, marketing and technology studio at 447 Broadway in New York and 45 Fitzroy Street in London, online at 2pt.ai. It is not connected to 2POINT Agency, which is a separate company.",
  },
  {
    id: "creative-agency-new-york",
    category: "about",
    question: "Is 2PT a creative agency in New York?",
    answer:
      "Yes. 2PT is a creative, marketing and AI agency headquartered at 447 Broadway in SoHo, New York, with a second studio in London. One team runs strategy, creative, media and technology for brands including Mars Petcare, Yamaha, Kyndryl and Accenture.",
  },
]

export const FAQ_CATEGORIES: { id: FAQItem["category"]; label: string }[] = [
  { id: "studio", label: "The studio" },
  { id: "activation", label: "Market activation" },
  { id: "engagement", label: "Working with us" },
  { id: "capability", label: "Disciplines and capability" },
  { id: "about", label: "About 2PT" },
]
