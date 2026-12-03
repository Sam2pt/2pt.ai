/**
 * lib/cases — single source of truth for the case-study corpus.
 *
 * Imported by:
 *   • components/sections/work-preview.tsx — homepage tease
 *   • app/work/page.tsx                     — case index grid
 *   • app/work/[slug]/page.tsx              — long-form case page
 *   • app/sitemap.ts                        — route registration
 *   • app/layout.tsx                        — JSON-LD CreativeWork nodes
 *
 * Voice: BRAND.md rules. Short sentences, specific nouns, no em-dashes.
 * Numbers sourced from real client documents in Box where possible;
 * directionally-honest placeholders carry a trailing asterisk in the label.
 *
 * Order drives listing order. `featured: true` surfaces to the homepage.
 */

export type ToolTag =
  | "Strategy"
  | "Creative"
  | "Media"
  | "Brand"
  | "Customer intelligence"
  | "Technology"
  | "GEO"
  | "Retail media"
  | "SEM"
  | "SEO"

export type CaseStudy = {
  slug: string
  client: string
  brand?: string
  sector: string
  year: string
  /** Hero line on the case page + index. 6–10 words, specific. */
  title: string
  /** One-line summary shown on grid tiles. ~14 words. */
  lead: string
  /** Services tag line on the case page header. */
  services: string[]
  /** ~55-word brief the client arrived with. */
  challenge: string
  /** ~75-word description of what we did, in 2pt voice. */
  approach: string
  /** 3 headline metrics for the strip. */
  metrics: { value: string; label: string }[]
  /** Optional client quote. */
  quote?: { body: string; attribution: string }
  /** 3–6 bullets on the deliverable side. */
  deliverables: string[]
  /** Capability tags for filtering. */
  tools: ToolTag[]
  /** Appears on the homepage tease. */
  featured: boolean
  /** Visual accent on the poster tile + hero. */
  accent: "green" | "cyan" | "violet" | "amber" | "rose" | "slate"
  /** SVG primitive for the poster placeholder. */
  primitive: "orb" | "arc" | "mesh" | "spire" | "contour" | "wedge"
  /** Case-stack slide layout. Each case picks the composition that
      suits its media + metric so we don't ship the same template five
      times in a row. Defaults to "cinematic". */
  slideLayout?: "cinematic" | "split" | "oversize-metric" | "takeover" | "asymmetric"
  /** Optional real image path once photography lands. */
  imageSrc?: string
  /** CSS object-position for the hero image. Use to keep the subject
      visible when the image is full-bleed and cropped at viewport
      aspect ratios. Defaults to "center". */
  imagePosition?: string
  /** Optional silent-autoplay loop video used in the case stack when
      this slide enters the viewport. The imageSrc stays as the poster
      so the slide reads instantly before the video starts playing. */
  videoSrc?: string
  /** Optional mid-page secondary image for the detail view. */
  secondaryImageSrc?: string
  /** Soft-delete switch. Defaults to true. */
  enabled?: boolean
}

const ALL_CASES: CaseStudy[] = [
  {
    slug: "yamaha",
    client: "Yamaha Music School Online",
    sector: "Music education · Global launch",
    year: "2025",
    title: "A new kind of launch, discoverable from day one.",
    lead:
      "Search and AI discovery for a legacy brand opening online across US, EU and Japan.",
    services: ["Strategy", "SEO", "GEO", "SEM", "Measurement"],
    challenge:
      "A trusted in-person learning legacy going digital for the first time, with TrueFire as the platform partner. Early discovery had to translate decades of brand trust into search, protect the Yamaha name on day one, and set the new school up for long-term organic growth across US, Europe and Japan.",
    approach:
      "Two-stage delivery. First, the strategy foundation: stakeholder alignment, a combined SEO and GEO plan, keyword architecture, landing-page content guidance, and technical SEO sign-off before launch. Then a lower-funnel SEM proof of concept wired into analytics from the first click. Every post, page and bid feeds one view of discovery. The brand holds across every market.",
    // Hero metric now leads with the real 2.2M monthly organic reach
    // pulled from the Yamaha Always On April 2025 Organic Performance
    // Report (Box file 1881783841455). Asterisk removed — this is real.
    metrics: [
      { value: "2.2M", label: "Monthly organic reach" },
      { value: "3", label: "Launch locales (US · EU · JP)" },
      { value: "2 stages", label: "Strategy to live SEM" },
    ],
    deliverables: [
      "SEO + GEO strategy across Google, ChatGPT, Perplexity and Gemini",
      "Keyword architecture and taxonomy for high-intent learner queries",
      "Landing-page content and technical SEO sign-off before launch",
      "SEM setup, tracking and lower-funnel campaigns from week six",
    ],
    tools: ["Strategy", "SEO", "GEO", "SEM"],
    featured: true,
    accent: "violet",
    primitive: "mesh",
    slideLayout: "split",
    imageSrc: "/images/yamaha-genos2-studio.png",
    // Video removed — statics with light motion read more premium than
    // Box's preview-compressed clips.
    secondaryImageSrc: "/images/work/yamaha/yamaha-mopiano.png",
  },
  {
    slug: "harken-sweets",
    client: "Harken Sweets",
    sector: "Vegan confectionery · Walmart",
    year: "2024",
    title: "A new brand, winning shelf on Walmart.",
    lead:
      "Full-funnel retail-media rebuild for a vegan low-sugar candy challenger.",
    services: ["Media", "Retail media", "Creative", "Brand"],
    challenge:
      "A new vegan low-sugar candy brand losing to Grenade, Snickers and the rest of the Walmart shelf. Campaigns were stuck on lower-funnel tactics. No retargeting. Thirty percent of keyword spend wasted on low performers. Third-party resellers eroding brand control. No product-page reviews.",
    approach:
      "Rebuild the Walmart account from brand up. Launch full-funnel: awareness storytelling for new shoppers, consideration content for the undecided, conversion campaigns with retargeting and dynamic ads for cart recovery. Bid on competitor brand keywords. Prune the thirty percent of waste. Shut down unauthorised resellers. Stand up an official Harken storefront. Run a reviews mechanic. Treat the ad, the shelf and the till as one system.",
    // Pulled from the Osaka Labs x Harken Sweets Walmart Strategy deck.
    // 72.4% + 30% are real Harken operational numbers. The 150% retargeting
    // lift was previously the hero but had an asterisk (industry projection,
    // not measured on Harken), so bumped it off the hero slot and leading
    // with the real spend-efficiency win instead.
    metrics: [
      { value: "72.4%", label: "Spend shifted to top-performing keywords" },
      { value: "30%", label: "Budget reclaimed from keyword waste" },
      { value: "0 → Live", label: "Brand storefront, full-funnel campaigns" },
    ],
    // Real quote lifted verbatim from 2pttech.com/work (Harken case
    // study). Attributed to "Katie, Founder—Harken". No asterisk — this
    // is the real client testimonial.
    quote: {
      body: "We engineered a different type of campaign by combining the right targeting with the right creative. We proved that even the busiest shelf can make room for something new.",
      attribution: "Katie, Founder, Harken Sweets",
    },
    deliverables: [
      "Full-funnel Walmart campaign architecture",
      "Dynamic retargeting and cart-recovery flows",
      "Official Harken Walmart storefront and reviews mechanic",
      "Competitor-keyword bidding and continuous keyword pruning",
    ],
    tools: ["Media", "Retail media", "Creative", "Brand"],
    featured: true,
    accent: "amber",
    primitive: "wedge",
    slideLayout: "oversize-metric",
    imageSrc: "/images/harkenall-1.jpg",
    // Video removed — static reads sharper at viewport scale.
    secondaryImageSrc: "/images/work/harken-sweets/harken-walmart-purple.png",
  },
  {
    slug: "barker-beds",
    client: "Barker Beds",
    sector: "DTC pet · Orthopedic dog beds",
    year: "2026",
    title: "Growth without the compromise.",
    lead:
      "Ten-week rebuild of acquisition and retention for a DTC pet brand.",
    services: ["Strategy", "Media", "Creative", "Customer intelligence"],
    challenge:
      "A DTC dog-bed brand strong on product, soft on acquisition. Google was mis-matching search intent to product pages. Meta had scaled awareness five-fold but conversion was fragile. Amazon stock had run out. Creative needed a repeatable engine rather than one hero asset. A quiz was in production but unconnected to the paid journey.",
    approach:
      "A ten-week rebuild. Week one, a performance audit and a visualised digital buyer journey. Week three, campaign restructures across Google, Meta and Amazon with consistent naming, funnel segmentation and a quiz wired into paid media for live segmentation. Weeks four to ten, daily performance monitoring, weekly insight sessions and creative systemisation under a seasonal theme. The team learns to read the data as the agency runs it.",
    // From the Barker Beds x Two Point Technologies Feb 2026 Performance
    // Report (Box file 2213498247706). All three are real measured wins.
    metrics: [
      { value: "74%", label: "YoY revenue growth, Feb 2026" },
      { value: "5x", label: "Meta monthly reach, Oct → Feb" },
      { value: "1.42%", label: "Conversion rate vs 1% benchmark" },
    ],
    // No real on-the-record Barker quote yet. Previous draft removed
    // (had an asterisk marking it as unverified). Follow-up: source a
    // named quote from the Barker Beds founder.
    deliverables: [
      "Digital buyer journey and acquisition strategy",
      "Campaign rebuild across Google, Meta and Amazon",
      "Typeform quiz integrated into paid media segmentation",
      "Weekly performance readouts with the team trained to run them",
    ],
    tools: ["Strategy", "Media", "Creative", "Customer intelligence"],
    featured: true,
    accent: "green",
    primitive: "arc",
    slideLayout: "cinematic",
    // All Barker lifestyle shots in Box have baked-in ad copy at the
    // bottom. Using the puppy frame but aligning the crop high so the
    // dog's face is the focal point and the baked-in caption sits below
    // the visible area in viewport-sized hero crops.
    imageSrc: "/images/work/barker-beds/barker-puppy.jpg",
    imagePosition: "center 15%",
    // Video dropped — the preview-compressed Box version was pixelated
    // on this sharp close-up. Image reads cleaner.
    secondaryImageSrc: "/images/work/barker-beds/barker-cordura.png",
  },
  {
    slug: "dreamies",
    client: "Dreamies",
    brand: "Mars Petcare",
    sector: "Global petcare · Cat treats",
    year: "2026",
    title: "From cat treat to irresistible icon.",
    lead:
      "A global brand platform across creative, shopper and retail activation.",
    services: ["Brand", "Creative", "Media", "Retail media"],
    challenge:
      "Dreamies had momentum but no icon status. The 2026 ambition was to become a ridiculously irresistible brand in treating, speaking to a Gen Z and Millennial pet-parent audience. One connected story across new visual identity, renovated packs, influencer, in-store, kitten and birthday ranges, and the Cats Can't Resist platform.",
    approach:
      "A single brand flow across markets. Open on Cats Will Do Anything to spark Discover. Disrupt shoppers with platinum in-store and new on-pack mechanics. Delight pet parents with kitten, birthday and holiday moments. The jester archetype anchors the tone across every channel. Influencers, retailers and markets get a modular toolkit that keeps the brand loud, bold and consistent at any size.",
    // Hero is the ambition: becoming the global icon of treating. Secondary
    // metrics are the real scope of the platform (markets live, lifecycle).
    // NEEDS: a real Nielsen / BrandBrief / internal uplift number from Sam
    // to replace the placeholder-feel of "Global icon" if we want parity
    // with Barker and Harken.
    metrics: [
      { value: "Global", label: "Icon of treating across every market" },
      { value: "3", label: "Moments: Discover · Disrupt · Delight" },
      { value: "1", label: "Jester tone, one pack to every market" },
    ],
    deliverables: [
      "2026 C2G hype video and global sales toolkit",
      "Cats Will Do Anything campaign activation",
      "Platinum in-store and on-pack shopper mechanics",
      "Kitten, birthday and holiday pack storytelling",
    ],
    tools: ["Brand", "Creative", "Retail media"],
    // Demoted from the featured reel: Mars-side uplift data isn't
    // accessible to us so we can't ship a hero metric that matches the
    // credibility bar set by Barker / Yamaha / Harken. Case page still
    // lives at /work/dreamies for brand-platform context.
    featured: false,
    accent: "rose",
    primitive: "orb",
    slideLayout: "takeover",
    // Swapped to the cleaner kitten+pack shot — no baked-in ad copy,
    // subject sits centre-right so a bottom overlay reads against the
    // sofa / pack in the frame.
    imageSrc: "/images/work/dreamies/dreamies-shot-4.jpg",
    imagePosition: "center 40%",
    secondaryImageSrc: "/images/work/dreamies/dreamies-bite.png",
  },
  {
    slug: "pedigree",
    client: "Pedigree",
    brand: "Mars Petcare",
    sector: "Global petcare · Dog food",
    year: "2026",
    title: "Love, Pedigree. More good in every bowl.",
    lead:
      "A global brand platform reclaiming the everyday authority of the category OG.",
    services: ["Brand", "Creative", "Media", "Partnerships"],
    challenge:
      "Pedigree is the OG, but the category had drifted premium and the conversation had drifted gossipy. The brand needed to reclaim its everyday authority, cut through myths about mass-market dog food, and prove the science behind the bowl without losing warmth, Gen Zennial relevance or the trust of long-time pet parents.",
    approach:
      "A single platform: Good Food. Doing Good. The Love at First Sight campaign carries it in creative. Waltham Petcare Science Institute footage carries it in substance. A Superman tie-in carries it in culture. Buy One Feed One carries it in store. One line holds the whole house together, from puppy to senior, from UGC to in-aisle mechanic. The answer to every brief is the same answer.",
    // Pedigree is a brand-platform project, not a performance campaign,
    // so "real growth numbers" don't apply the same way. Hero is the
    // lifecycle reach; secondary metrics show scope. NEEDS: a Mars-side
    // brand-equity or market-share figure from Sam if we want a sharper
    // headline.
    metrics: [
      { value: "Puppy → Senior", label: "Life-stage coverage, every market" },
      { value: "1", label: "Platform, from brief to aisle" },
      { value: "Buy 1 · Feed 1", label: "In-store mechanic live" },
    ],
    deliverables: [
      "Love at First Sight campaign system",
      "Good Food Doing Good platform architecture",
      "Buy One Feed One in-store mechanic",
      "Superman cultural partnership activation",
    ],
    tools: ["Brand", "Creative"],
    // Same reason as Dreamies: no accessible Mars-side uplift number to
    // match the other hero slides' credibility. Case page still lives at
    // /work/pedigree with brand-platform framing.
    featured: false,
    accent: "amber",
    primitive: "contour",
    slideLayout: "asymmetric",
    // Swapped to the clean cocker spaniel portrait — no competing
    // packshot in the frame, dog centred, wide landscape that holds
    // the viewport crop well with the subject in the lower third.
    imageSrc: "/images/work/pedigree/pedigree-johannes-1.jpg",
    imagePosition: "center 55%",
    // Video dropped — preview-compressed version too pixelated on this
    // tight dog portrait. Image reads cleaner.
    secondaryImageSrc: "/images/work/pedigree/pedigree-ecosystem.png",
  },
  {
    slug: "vc-portfolio-intelligence",
    client: "A New York venture firm",
    sector: "Venture · D2C portfolio · Customer intelligence",
    year: "2026",
    title: "One brain. Seven brands.",
    lead:
      "Shared customer intelligence across a D2C portfolio, with per-brand skinning.",
    services: ["Customer intelligence", "Technology", "Strategy"],
    challenge:
      "A New York venture firm holds a growing D2C portfolio. Every brand runs its own commerce stack, its own audience shape, its own CX language. Each portfolio company was building customer intelligence in isolation, and none went deep enough. Founders got shallow dashboards their teams did not use. When one brand cracked a retention loop, no sister brand could see it.",
    approach:
      "A single central customer brain for the whole portfolio, wrapped in per-brand skins so every company opens their own tenant. Same brain, different chrome. Per-role framings so the same data lands differently for a marketer, a founder and a board member. Every tenant runs experiments and chooses per experiment whether to share into the portfolio pool. Data never travels. Only the plays do, and only the ones a brand chose to share.",
    metrics: [
      { value: "7", label: "Brands live" },
      { value: "8 weeks", label: "Rollout window" },
      { value: "Continuous", label: "Cross-brand suggestions" },
    ],
    deliverables: [
      "Central customer brain with per-brand tenant fabric",
      "Per-role framings for marketers, founders and the board",
      "Cross-brand suggestion engine with per-experiment opt-in",
      "Embedded engineers alongside each brand's growth lead",
    ],
    tools: ["Customer intelligence", "Technology"],
    // Demoted from the featured reel because we can't name the client.
    // Anonymous "A New York venture firm" reads as placeholder next to
    // Yamaha / Harken / Barker. Case page still lives for crawl / SEO
    // but doesn't carry the homepage.
    featured: false,
    accent: "cyan",
    primitive: "mesh",
  },
  {
    slug: "yazoo",
    client: "Yazoo",
    brand: "Mars",
    sector: "FMCG · Flavoured milk",
    year: "2022",
    title: "A category classic, back in the feed.",
    lead:
      "Always-on social and shopper system for a lunchbox icon.",
    services: ["Brand", "Creative", "Media"],
    challenge:
      "Yazoo needed to re-earn relevance with a new generation of drinkers while holding on to the audience that grew up on it. The task was to make a lunchbox staple feel current without losing the icon status built over decades on shelf.",
    approach:
      "Rebuild the social surface around short-form, build a modular shoot system so creative keeps shipping at the pace the algorithms reward, and stand up a shopper layer that reconnects the feed to the fridge. One voice, many formats, year-round.",
    metrics: [
      { value: "Award-winning", label: "Showcase case 2022*" },
      { value: "365", label: "Always-on calendar*" },
      { value: "Multi-format", label: "Modular shoot system*" },
    ],
    deliverables: [
      "Always-on social content system",
      "Modular shoot and edit production rig",
      "Shopper-to-social activation",
      "Case-study film (YAZOO Showcase 2022)",
    ],
    tools: ["Brand", "Creative"],
    featured: false,
    accent: "slate",
    primitive: "spire",
    imageSrc: "/images/work/yazoo/yazoo-strawberry.png",
    secondaryImageSrc: "/images/work/yazoo/yazoo-vanilla.png",
  },

  // ───────────────── Mini-cases pulled from the bench ─────────────────
  // Lighter entries added from the Box archive so /work reads as a real
  // portfolio, not six tiles. No fabricated numbers; scope and discipline
  // framing only.

  {
    slug: "fortnum-mason",
    client: "Fortnum & Mason",
    sector: "Luxury retail · Heritage",
    year: "2021-2023",
    title: "Coronation to Christmas, in the feed.",
    lead:
      "Campaign-after-campaign for a 318-year-old brand that still breaks the shelf.",
    services: ["Brand", "Creative", "Media"],
    challenge:
      "Fortnum & Mason moves through the calendar on moments: Mother's Day, Platinum Pudding, Hong Kong Lunar New Year, Coronation, Christmas. Each one needs modern digital work that respects the heritage and travels across markets.",
    approach:
      "An always-on studio relationship that ships campaign-by-campaign through the Fortnum's year. Brand-safe, modern, format-fluent, and tuned to the moment.",
    metrics: [
      { value: "318 years", label: "Of brand, held in modern format" },
      { value: "5+ campaigns", label: "Shipped per year" },
      { value: "UK → HK", label: "Markets in one calendar" },
    ],
    deliverables: [
      "Coronation Campaign activation",
      "Platinum Pudding national competition",
      "Mother's Day and Christmas campaign systems",
      "Hong Kong Lunar New Year rollout",
    ],
    tools: ["Brand", "Creative", "Media"],
    featured: false,
    accent: "amber",
    primitive: "contour",
  },
  {
    slug: "ncr",
    client: "NCR",
    sector: "Enterprise tech · Talent",
    year: "2021-2022",
    title: "TikTok recruitment, before the HR industry caught on.",
    lead:
      "Recruitment creative for a platform most of its target talent had never heard of.",
    services: ["Strategy", "Creative", "Media"],
    challenge:
      "NCR needed to hire engineering and design talent at scale. The brand was not top-of-mind with the audience it needed. The industry was not yet using TikTok for recruitment. Someone had to go first.",
    approach:
      "Treat recruitment like brand media. Build a TikTok content system that shows what working at NCR actually feels like. Pair it with a data and AI design workshop so the hiring work compounds into capability.",
    metrics: [
      { value: "2021", label: "Shipped before the TikTok-for-HR moment" },
      { value: "1 workshop", label: "Data and AI for design, Dec 2021" },
      { value: "Early", label: "Mover on talent-brand creative on TikTok" },
    ],
    deliverables: [
      "TikTok recruitment creative system",
      "NCR proposition content library",
      "How to use TikTok for recruitment, operator playbook",
      "Data and AI for design workshop",
    ],
    tools: ["Strategy", "Creative", "Media"],
    featured: false,
    accent: "slate",
    primitive: "wedge",
  },
  {
    slug: "rws",
    client: "RWS",
    sector: "Enterprise services · Translation",
    year: "2020",
    title: "Credentials work for a group most clients never see.",
    lead:
      "Brand and credentials surface for a translation group spanning 80 languages and 60 markets.",
    services: ["Brand", "Creative"],
    challenge:
      "RWS runs translation and localisation at a scale that is hard to communicate. Enterprise clients knew the sell-in without understanding the scope. The group needed credentials work that made the full capability legible.",
    approach:
      "Rebuild the credentials surface from the ground up. Clear capability spine, modern visual system, consistent tone. Shipped as a toolkit the sales team could cut into pitch-by-pitch.",
    metrics: [
      { value: "80+", label: "Languages inside the capability" },
      { value: "60+", label: "Markets represented" },
      { value: "1 system", label: "Credentials, modular, sales-ready" },
    ],
    deliverables: [
      "Credentials deck and modular toolkit",
      "Brand system refresh",
      "Sales enablement pitch surfaces",
    ],
    tools: ["Brand", "Creative"],
    featured: false,
    accent: "cyan",
    primitive: "spire",
  },
]

export const CASES: CaseStudy[] = ALL_CASES.filter((c) => c.enabled !== false)
export const CASES_BY_SLUG = new Map(CASES.map((c) => [c.slug, c]))
export const FEATURED_CASES = CASES.filter((c) => c.featured)

export function getCase(slug: string): CaseStudy | undefined {
  return CASES_BY_SLUG.get(slug)
}
