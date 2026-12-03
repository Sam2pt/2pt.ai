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

export const INDUSTRIES = ["Pet care", "Food & drink", "Technology & finance"] as const
export type Industry = (typeof INDUSTRIES)[number]

export type CaseStudy = {
  slug: string
  client: string
  /** Filter group on /work. */
  industry: Industry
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
  /** Optional recorded pass through the client's live site: two tall
      full-page captures shown in an auto-scrolling browser frame. */
  siteScroll?: {
    href: string
    host: string
    title: string
    caption: string
    pages: [SiteScrollPage, SiteScrollPage]
  }
  /** Optional client logo, shown in place of the typed name on the homepage. */
  logo?: { src: string; width: number; height: number }
  /** Optional reel of vertical films as they ran in feed. */
  reel?: {
    /** Tile shape. Defaults to 9/16 (feed). */
    aspect?: "9/16" | "16/9" | "1/1"
    eyebrow: string
    title: string
    caption: string
    clips: { src: string; poster: string; label: string }[]
  }
  /** Soft-delete switch. Defaults to true. */
  enabled?: boolean
}

export type SiteScrollPage = { src: string; path: string; alt: string }

const ALL_CASES: CaseStudy[] = [
  {
    slug: "yamaha",
    industry: "Technology & finance",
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
    imageSrc: "/images/work/yamaha/yamaha-saxophone.jpg",
    imagePosition: "60% center",
    secondaryImageSrc: "/images/work/yamaha/yamaha-piano-keys.jpg",
    siteScroll: {
      href: "https://online.music-school.yamaha.com/ja",
      host: "online.music-school.yamaha.com",
      title: "Live in Japan.",
      caption: "The Japanese school, homepage to teachers, recorded from the site in market today.",
      pages: [
        {
          src: "/images/work/yamaha/yamaha-jp-scroll-home.webp",
          path: "/ja/",
          alt: "Yamaha Music School Online Japanese homepage",
        },
        {
          src: "/images/work/yamaha/yamaha-jp-scroll-teachers.webp",
          path: "/ja/teachers",
          alt: "Yamaha Music School Online Japanese teachers page, Yamaha-certified instructors",
        },
      ],
    },
  },
  {
    slug: "harken-sweets",
    industry: "Food & drink",
    client: "Harken Sweets",
    sector: "Vegan confectionery · Walmart",
    year: "2024",
    title: "A new brand, winning shelf on Walmart.",
    lead:
      "Full-funnel retail-media rebuild for a vegan low-sugar candy challenger.",
    services: ["Media", "Retail media", "Creative"],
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
    tools: ["Media", "Retail media", "Creative"],
    featured: true,
    accent: "amber",
    primitive: "wedge",
    slideLayout: "oversize-metric",
    imageSrc: "/images/work/harken-sweets/harken-bars-fan.jpg",
    imagePosition: "center 40%",
    secondaryImageSrc: "/images/work/harken-sweets/harken-valentines.jpg",
    // 8s cuts from Box 1857890750208, 1891549684068, 1664649222039 (360p preview).
    reel: {
      aspect: "16/9",
      eyebrow: "In market",
      title: "Small bar, big shelf.",
      caption: "Spots from the Walmart push: We Shrunk The Bar, Tastes Just Like The Real Thing and the Halloween candy aisle.",
      clips: [
        { src: "/videos/work/harken-sweets/harken-shrunk.mp4", poster: "/videos/work/harken-sweets/harken-shrunk.jpg", label: "We Shrunk The Bar" },
        { src: "/videos/work/harken-sweets/harken-tastes.mp4", poster: "/videos/work/harken-sweets/harken-tastes.jpg", label: "Tastes just like the real thing" },
        { src: "/videos/work/harken-sweets/harken-walmart-halloween.mp4", poster: "/videos/work/harken-sweets/harken-walmart-halloween.jpg", label: "Walmart Halloween" },
      ],
    },
  },
  {
    slug: "barker-beds",
    industry: "Pet care",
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
      "A ten-week rebuild. Week one, a performance audit and a visualised digital buyer journey. Week three, campaign restructures across Google, Meta and Amazon with consistent naming, funnel segmentation and a quiz wired into paid media for live segmentation. Weeks four to ten, daily performance monitoring, weekly insight sessions and a creative system built on seasonal themes, from More Good Days to Sleep Is Your Dog’s Superpower. Meta reach grew more than five-fold from October to January. Conversion held at 1.42% against a 1% benchmark.",
    // From the Barker Beds x Two Point Technologies Feb 2026 Performance
    // Report (Box file 2213498247706): 74% YoY growth, 24% AOV, 38% orders,
    // 3.99 ROAS, 1.42% CR vs 1% benchmark, Meta reach 5x Oct to Jan.
    metrics: [
      { value: "74%", label: "YoY growth on Shopify, Feb 2026" },
      { value: "+38%", label: "Orders, with AOV up 24%" },
      { value: "3.99", label: "ROAS against a 3 to 4x target" },
    ],
    // No real on-the-record Barker quote yet. Previous draft removed
    // (had an asterisk marking it as unverified). Follow-up: source a
    // named quote from the Barker Beds founder.
    deliverables: [
      "Digital buyer journey and acquisition strategy",
      "Campaign rebuild across Google, Meta and Amazon",
      "Typeform quiz integrated into paid media segmentation",
      "Persona-led creative system: Golden Year Guardians, First Time Pet Parents, Dog Devotees",
      "Weekly performance readouts with the team trained to run them",
    ],
    tools: ["Strategy", "Media", "Creative", "Customer intelligence"],
    featured: true,
    accent: "green",
    primitive: "arc",
    slideLayout: "cinematic",
    imageSrc: "/images/work/barker-beds/barker-owner-travel.jpg",
    imagePosition: "center 45%",
    secondaryImageSrc: "/images/work/barker-beds/barker-lakeside.jpg",
    // 8s cuts of our Meta films (Box: Relaunch Aug 2025 1950243534595,
    // 1950238720279, 1950241741276; You Gave Me Oct 2025 2042062708648;
    // Holiday Gifting Dec 2025 2068719256619). Recorded from Box's 360p
    // preview; swap for cuts of the masters when they land.
    reel: {
      eyebrow: "In feed",
      title: "One film per audience.",
      caption: "Persona-led Meta films for Golden Year Guardians, First Time Pet Parents and Dog Devotees, refreshed with every seasonal theme.",
      clips: [
        { src: "/videos/work/barker-beds/barker-devotees.mp4", poster: "/videos/work/barker-beds/barker-devotees.jpg", label: "Dog Devotees" },
        { src: "/videos/work/barker-beds/barker-golden-years.mp4", poster: "/videos/work/barker-beds/barker-golden-years.jpg", label: "Golden Year Guardians" },
        { src: "/videos/work/barker-beds/barker-first-time.mp4", poster: "/videos/work/barker-beds/barker-first-time.jpg", label: "First Time Pet Parents" },
        { src: "/videos/work/barker-beds/barker-you-gave-me.mp4", poster: "/videos/work/barker-beds/barker-you-gave-me.jpg", label: "You Gave Me" },
        { src: "/videos/work/barker-beds/barker-holiday-puppy.mp4", poster: "/videos/work/barker-beds/barker-holiday-puppy.jpg", label: "Holiday gifting" },
      ],
    },
  },
  {
    slug: "dreamies",
    industry: "Pet care",
    client: "Dreamies",
    brand: "Mars Petcare",
    sector: "Global petcare · Cat treats",
    year: "2026",
    title: "From cat treat to irresistible icon.",
    lead:
      "A global brand platform across creative, shopper and retail activation.",
    services: ["Creative", "Media", "Retail media"],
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
    tools: ["Creative", "Retail media"],
    // Demoted from the featured reel: Mars-side uplift data isn't
    // accessible to us so we can't ship a hero metric that matches the
    // credibility bar set by Barker / Yamaha / Harken. Case page still
    // lives at /work/dreamies for brand-platform context.
    featured: false,
    accent: "rose",
    primitive: "orb",
    slideLayout: "takeover",
    imageSrc: "/images/work/dreamies/dreamies-kitten.jpg",
    imagePosition: "center 35%",
    secondaryImageSrc: "/images/work/dreamies/dreamies-cat-treat.jpg",
    // 8s cuts from Box 1490705310118 (C2G hype film) and 1470152543926 (360p preview).
    reel: {
      aspect: "16/9",
      eyebrow: "On screen",
      title: "Loud, bold, irresistible.",
      caption: "Cuts from the 2026 hype film and the Chill & Play spot.",
      clips: [
        { src: "/videos/work/dreamies/dreamies-double.mp4", poster: "/videos/work/dreamies/dreamies-double.jpg", label: "2026 hype film" },
        { src: "/videos/work/dreamies/dreamies-chill-play.mp4", poster: "/videos/work/dreamies/dreamies-chill-play.jpg", label: "Chill & Play" },
      ],
    },
  },
  {
    slug: "pedigree",
    industry: "Pet care",
    client: "Pedigree",
    brand: "Mars Petcare",
    sector: "Global petcare · Dog food",
    year: "2026",
    title: "Love, Pedigree. More good in every bowl.",
    lead:
      "A global brand platform reclaiming the everyday authority of the category OG.",
    services: ["Creative", "Media", "Partnerships"],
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
      { value: "40M", label: "Reach" },
      { value: "1", label: "Platform, from brief to aisle" },
      { value: "Buy 1 · Feed 1", label: "In-store mechanic live" },
    ],
    deliverables: [
      "Love at First Sight campaign system",
      "Good Food Doing Good platform architecture",
      "Buy One Feed One in-store mechanic",
      "Superman cultural partnership activation",
    ],
    tools: ["Creative"],
    // Same reason as Dreamies: no accessible Mars-side uplift number to
    // match the other hero slides' credibility. Case page still lives at
    // /work/pedigree with brand-platform framing.
    featured: false,
    accent: "amber",
    primitive: "contour",
    slideLayout: "asymmetric",
    imageSrc: "/images/work/pedigree/pedigree-spaniel-chew.jpg",
    imagePosition: "center 40%",
    secondaryImageSrc: "/images/work/pedigree/pedigree-retriever-dentastix.jpg",
    // 8s cuts from Box 1821832502135, 1820774221942, 1802267330181 (360p preview). The 15s TV spot is BBDO's, not ours: excluded.
    reel: {
      aspect: "16/9",
      eyebrow: "On screen",
      title: "One platform, every screen.",
      caption: "Cuts from the Good Food. Doing Good. platform: the platform film, the ecosystem story and the Amazon edit.",
      clips: [
        { src: "/videos/work/pedigree/pedigree-pome.mp4", poster: "/videos/work/pedigree/pedigree-pome.jpg", label: "Platform film" },
        { src: "/videos/work/pedigree/pedigree-ecosystem.mp4", poster: "/videos/work/pedigree/pedigree-ecosystem.jpg", label: "Ecosystem" },
        { src: "/videos/work/pedigree/pedigree-amazon.mp4", poster: "/videos/work/pedigree/pedigree-amazon.jpg", label: "Amazon" },
      ],
    },
  },
  {
    slug: "this",
    industry: "Food & drink",
    client: "THIS",
    sector: "Plant-based food · Challenger brand",
    year: "2019-2020",
    title: "Launching what is now Europe\u2019s largest independent vegan food company.",
    lead:
      "Film, paid social and search for a plant-based challenger. Search work that outranked the dictionary for the word \u201cthis\u201d.",
    services: ["Strategy", "Creative", "Media", "SEO"],
    challenge:
      "THIS makes plant-based meat that is meant to taste like the real thing. The name is a gift for a brand and a problem for search. \u201cThis\u201d is one of the most common words in English, and the dictionary owns the result. The brand needed reach, a following and a share of search it could not get from its name alone.",
    approach:
      "We put the product on camera first. A blind taste test set it against real meat, and a first birthday film told the brand\u2019s first year in one cut. Then we ran paid social with one job per platform: TikTok to send people to the site, Facebook and Instagram to grow the following, reported every month against cost per follower. Search and content worked the name until THIS outranked the dictionary for the word \u201cthis\u201d.",
    metrics: [
      { value: "1.9M", label: "Paid social impressions in a month" },
      { value: "3,246", label: "New followers in two months" },
      { value: "$1.22", label: "Per new potential customer" },
    ],
    deliverables: [
      "Blind taste test film",
      "First birthday brand film",
      "Crowdfunding campaign creative",
      "Paid social on TikTok, Facebook and Instagram",
      "Search and content that outranked the dictionary",
      "Monthly performance reporting",
    ],
    tools: ["Strategy", "Creative", "Media", "SEO"],
    featured: false,
    accent: "amber",
    primitive: "orb",
    imageSrc: "/images/work/this/this-sausage-sky.jpg",
    imagePosition: "center 35%",
    secondaryImageSrc: "/images/work/this/this-sandwich-sky.jpg",
    // this.co was built by another studio; the caption says "in market",
    // never that we made the site.
    siteScroll: {
      href: "https://www.this.co",
      host: "this.co",
      title: "Still changing everything.",
      caption: "The brand we helped launch, in market today. Homepage to the range.",
      pages: [
        {
          src: "/images/work/this/this-scroll-home.webp",
          path: "/",
          alt: "THIS homepage: THIS changes everything, about plant-based food",
        },
        {
          src: "/images/work/this/this-scroll-range.webp",
          path: "/products?types=chicken",
          alt: "THIS product range and awards, including The Drum Awards for social media",
        },
      ],
    },
  },
  {
    slug: "declaration-partners",
    industry: "Technology & finance",
    client: "Declaration Partners",
    sector: "Investment · Digital activation",
    year: "2021-2026",
    title: "The digital front door for a growing investment firm.",
    lead:
      "Website, podcast and four years of steady upgrades for a family-office-backed investment firm.",
    services: ["Strategy", "Creative", "Technology"],
    challenge:
      "Declaration Partners invests across private investments, real estate and GP solutions, anchored by David M. Rubenstein. It needed a digital front door that matched that standing. Founders, partners and investors had to understand each strategy in seconds. And the site had to keep pace as the firm launched funds, deals and a podcast.",
    approach:
      "We designed and built the website, giving every strategy its own clear space. Then we stayed on. A strategy workshop and imagery direction. A digital elevation programme and an SEO and LinkedIn strategy. A podcast identity and a web home for every episode. Monthly support for hosting, security, SEO and analytics, with insights sent every month. In 2026 we planned a structured handover so the team runs the platform without us.",
    // Box: first SOW Dec 2021 894428351275, DEC2501 SOW 1721918094999, 9 project folders 145637993473, podcast show notes eps 1 to 14 1988555492611 and 1988555250289.
    metrics: [
      { value: "4+ years", label: "As the firm’s digital partner" },
      { value: "14", label: "Podcast episodes launched with show notes" },
      { value: "9", label: "Projects shipped" },
    ],
    deliverables: [
      "Website design and build",
      "Strategy workshop and imagery direction",
      "Digital elevation programme and SEO and LinkedIn strategy",
      "Podcast identity, web design and show notes",
      "Monthly support: hosting, security, SEO and analytics insights",
      "Structured handover and knowledge transfer",
    ],
    tools: ["Strategy", "Creative", "Technology"],
    featured: false,
    accent: "cyan",
    primitive: "mesh",
    imageSrc: "/images/work/declaration-partners/declaration-site-mockup.jpg",
    imagePosition: "center",
    siteScroll: {
      href: "https://www.declarationpartners.com",
      host: "declarationpartners.com",
      title: "The front door, live.",
      caption: "Homepage to portfolio, recorded from the site in market today.",
      pages: [
        {
          src: "/images/work/declaration-partners/declaration-scroll-home.webp",
          path: "/",
          alt: "Declaration Partners homepage, with anchor investor David M. Rubenstein",
        },
        {
          src: "/images/work/declaration-partners/declaration-scroll-portfolio.webp",
          path: "/private-investments/",
          alt: "Declaration Partners private investments portfolio",
        },
      ],
    },
  },
  {
    slug: "kyndryl",
    industry: "Technology & finance",
    client: "Kyndryl",
    sector: "Enterprise technology · Digital origination",
    // Pilot dates from the 10X Programme Impact Summary (Box 2166725473589):
    // "six-month pilot engagement running from October 2025 through March 2026".
    // Note: the internal progress doc (Box 2146589572328) says Sept 2025 – March 2026.
    year: "2025-2026",
    title: "From isolated campaigns to one media engine.",
    lead:
      "Six months to turn channel-by-channel campaigns into one coordinated media model.",
    services: ["Strategy", "Creative", "Media", "SEM", "Measurement"],
    // Scope + objective: Box 2166725473589. "Single-layered" media: Box 2146589572328.
    challenge:
      "Kyndryl wanted a faster, more adaptive digital marketing engine. Campaigns ran channel by channel. Creative took too long to produce and to react to performance data. Messaging needed proving against high-intent themes like AI and digital transformation. The pilot had one job: strengthen digital origination across user experience, performance marketing and consultancy.",
    // Phases: Box 2166725473589. Film rollout, chatbot UX, full-funnel playbook:
    // Box 2146589572328 (10x Progress Update & Operating Model Alignment).
    approach:
      "Three phases. October to December, creative foundations: frameworks rebuilt so assets ship faster, starting with an AI Assessment film, then versions for financial services, healthcare and retail, then Modernization and Cyber Resilience. December to February, structured message testing across search and social. February to March, activation on YouTube and Display, which alone drove 70.6M impressions. Alongside, chatbot UX for the site and a full-funnel growth playbook.",
    // All three verbatim from the 10X Programme Impact Summary (Box 2166725473589):
    // "over 71 million impressions across search, social, display and video",
    // "more than 455,000 clicks across platforms", search "6.7% click-through rate".
    // Underlying: Search 508,103 impr / 33,918 clicks / $86,679 spend;
    // Paid social 771,685 impr / 39,773 clicks; YouTube + Display
    // 70,612,899 impr / 382,119 clicks / $119,217 spend.
    metrics: [
      { value: "71M+", label: "Impressions across search, social, display and video" },
      { value: "455k+", label: "Clicks across platforms" },
      { value: "6.7%", label: "Paid search click-through rate" },
    ],
    // No client quote in Box.
    deliverables: [
      "AI Assessment film series for financial services, healthcare and retail",
      "Modernization and Cyber Resilience films for portfolio storytelling",
      "Structured message testing across paid search and social",
      "YouTube and Display activation under one coordinated media model",
      "Chatbot strategy and UX in Figma, with landing page and journey guidance",
      "Full-funnel growth playbook with test-and-learn guardrails",
    ],
    tools: ["Strategy", "Creative", "Media", "SEM"],
    featured: false,
    accent: "cyan",
    primitive: "contour",
    slideLayout: "split",
    // Hero still: our AI Assessment email hero (Box 2105181239711, 800x600).
    // Secondary: frame from the AI Modernization film (Box 2153776415377,
    // preview rendition 640x360). Source films for a reel, all made by 2pt:
    // 2153776415377 AI Modernization, 2153776321750 Cyber Resilience,
    // 2059942943620 AI Maturity Assessment Retail.
    imageSrc: "/images/work/kyndryl/kyndryl-ai-assessment-portrait.jpg",
    imagePosition: "center 70%",
    secondaryImageSrc: "/images/work/kyndryl/kyndryl-benchmark-frame.jpg",
    // 8s cuts from Box 2153776415377, 2153776321750, 2059942943620 (360p preview), all made by 2pt.
    reel: {
      aspect: "16/9",
      eyebrow: "Films",
      title: "One framework, many markets.",
      caption: "Assessment films for Modernization, Cyber Resilience and Retail, built on one framework so new versions ship fast.",
      clips: [
        { src: "/videos/work/kyndryl/kyndryl-modernization.mp4", poster: "/videos/work/kyndryl/kyndryl-modernization.jpg", label: "Modernization" },
        { src: "/videos/work/kyndryl/kyndryl-cyber-resilience.mp4", poster: "/videos/work/kyndryl/kyndryl-cyber-resilience.jpg", label: "Cyber Resilience" },
        { src: "/videos/work/kyndryl/kyndryl-ai-maturity-retail.mp4", poster: "/videos/work/kyndryl/kyndryl-ai-maturity-retail.jpg", label: "AI Maturity, Retail" },
      ],
    },
  },
  {
    slug: "accenture",
    industry: "Technology & finance",
    client: "Accenture",
    brand: "Investment Management Business Insights",
    sector: "Professional services · Client portal",
    // Case study deck dated Nov 2018 (Box 710540238998). Hidden by displayYear.
    year: "2018",
    title: "Rebuilding the research portal behind Accenture’s insights business.",
    lead:
      "Portal overhaul and member launch campaign for a 600-member investment research service.",
    services: ["Strategy", "Creative", "Technology", "Customer intelligence"],
    // Acquisition of Investit (Sept 2017), 600+ paid members, low usage
    // frequency, poor mobile usability, unclear notifications, thin content:
    // Box 710540238998. Fragmented assets across three properties:
    // Box 710540464401 (Branding Findings).
    challenge:
      "Accenture acquired Investit in 2017, and with it a research portal used by over 600 paid members. The user base was strong but usage was infrequent. Mobile was hard to use. Notifications confused people. There was little content to bring members back. The portal had to meet the bar of the Accenture brand without making regular members relearn it.",
    // Workshops, stripping non-essentials, discovery/search/taxonomy first,
    // then visual design to Accenture guidelines, multi-platform delivery:
    // Box 710540238998. WordPress build: Box 710540464401 ("portal.investit.com
    // build sits on wordpress") and 710539691976 (WordPress mockups).
    // Test scripts and user guides: Box 710539210621, 710536926551.
    approach:
      "We started with user research workshops to set technical requirements and member expectations. Then we stripped out non-essential features and rebuilt around discovery, search, taxonomy and usability, so members reach a paper or an event RSVP fast. The visual layer followed Accenture brand guidelines. We built on WordPress with a development partner, tested it, wrote the user guides, and launched it to members with email, print and social.",
    // Scope facts, verbatim from Box 710540238998. The deck's "Revamped Portal
    // Results" column is empty, so no outcome metrics are claimed.
    metrics: [
      { value: "600+", label: "Paid members on the portal" },
      { value: "3", label: "Platforms: mobile, desktop and tablet" },
      { value: "5", label: "Core features rebuilt" },
    ],
    // No client quote in Box.
    // The five features: Box 710540238998 (Solution: Features slide).
    deliverables: [
      "User research workshops and portal requirements",
      "Advanced search, filtering and content taxonomy",
      "UX and visual redesign to Accenture brand guidelines",
      "WordPress build, test scripts and user guides",
      "Member launch campaign: emails, flyers, sales deck and social cards",
    ],
    tools: ["Strategy", "Creative"],
    featured: false,
    accent: "violet",
    primitive: "mesh",
    slideLayout: "split",
    // Hero and secondary: homepage and events pages from the AIMBI WordPress
    // mockups (Box 710539691976, pages 11 and 13), cropped to the browser.
    imageSrc: "/images/work/accenture/accenture-portal-home.jpg",
    imagePosition: "center top",
    secondaryImageSrc: "/images/work/accenture/accenture-portal-events.jpg",
    // Official logo from Box (754700441585), recoloured black for light fields.
    logo: { src: "/brand/clients/accenture-logo-black.png", width: 1760, height: 466 },
  },
  {
    slug: "yazoo",
    industry: "Food & drink",
    client: "Yazoo",
    brand: "Mars",
    sector: "FMCG · Flavoured milk",
    year: "2022",
    title: "A category classic, back in the feed.",
    lead:
      "Always-on social and shopper system for a lunchbox icon.",
    services: ["Creative", "Media"],
    challenge:
      "Yazoo needed to re-earn relevance with a new generation of drinkers while holding on to the audience that grew up on it. The task was to make a lunchbox staple feel current without losing the icon status built over decades on shelf.",
    approach:
      "Rebuild the social surface around short-form, build a modular shoot system so creative keeps shipping at the pace the algorithms reward, and stand up a shopper layer that reconnects the feed to the fridge. One voice, many formats, year-round.",
    metrics: [
      { value: "Award-winning", label: "YAZOO Showcase case study" },
      { value: "365", label: "Days a year, always on" },
      { value: "Multi-format", label: "Modular shoot system" },
    ],
    deliverables: [
      "Always-on social content system",
      "Modular shoot and edit production rig",
      "Shopper-to-social activation",
      "Case-study film for the YAZOO Showcase",
    ],
    tools: ["Creative"],
    featured: false,
    accent: "slate",
    primitive: "spire",
    imageSrc: "/images/work/yazoo/yazoo-splatter.png",
    imagePosition: "center",
    secondaryImageSrc: "/images/work/yazoo/yazoo-strawberry.png",
    // Cuts from Box 1139227464079, 1139237600023, 1136081165930, 933948730498,
    // 1451118239223, 1139231873198, 934337640067, 1258745220358 (360p preview).
    reel: {
      aspect: "9/16",
      eyebrow: "In feed",
      title: "Short-form, all year.",
      caption: "Cuts from the always-on social system, from Eurovision to Halloween.",
      clips: [
        { src: "/videos/work/yazoo/yazoo-eurovision.mp4", poster: "/videos/work/yazoo/yazoo-eurovision.jpg", label: "Eurovision" },
        { src: "/videos/work/yazoo/yazoo-cereal.mp4", poster: "/videos/work/yazoo/yazoo-cereal.jpg", label: "Cereal" },
        { src: "/videos/work/yazoo/yazoo-halloween.mp4", poster: "/videos/work/yazoo/yazoo-halloween.jpg", label: "Halloween" },
        { src: "/videos/work/yazoo/yazoo-magic-8.mp4", poster: "/videos/work/yazoo/yazoo-magic-8.jpg", label: "Magic 8 Bottle" },
        { src: "/videos/work/yazoo/yazoo-cravings.mp4", poster: "/videos/work/yazoo/yazoo-cravings.jpg", label: "Cravings" },
        { src: "/videos/work/yazoo/yazoo-mixing-flavours.mp4", poster: "/videos/work/yazoo/yazoo-mixing-flavours.jpg", label: "Mixing flavours" },
        { src: "/videos/work/yazoo/yazoo-asmr.mp4", poster: "/videos/work/yazoo/yazoo-asmr.jpg", label: "ASMR" },
        { src: "/videos/work/yazoo/yazoo-flute.mp4", poster: "/videos/work/yazoo/yazoo-flute.jpg", label: "Flute" },
      ],
    },
  },

  // ───────────────── Mini-cases pulled from the bench ─────────────────
  // Lighter entries added from the Box archive so /work reads as a real
  // portfolio, not six tiles. No fabricated numbers; scope and discipline
  // framing only.

  {
    slug: "fortnum-mason",
    industry: "Food & drink",
    client: "Fortnum & Mason",
    sector: "Luxury retail · Heritage",
    year: "2021-2023",
    title: "Coronation to Christmas, in the feed.",
    lead:
      "Campaign-after-campaign for a 318-year-old brand that still breaks the shelf.",
    services: ["Creative", "Media"],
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
    tools: ["Creative", "Media"],
    featured: false,
    accent: "amber",
    primitive: "contour",
    imageSrc: "/images/work/fortnum-mason/fortnum-afternoon-tea.jpg",
    imagePosition: "center",
    secondaryImageSrc: "/images/work/fortnum-mason/fortnum-pastries.jpg",
    // 8s cuts from Box 1137341813808, 1137347688012, 1137349188906 (360p preview).
    reel: {
      aspect: "1/1",
      eyebrow: "In feed",
      title: "You, me and Fortnum’s.",
      caption: "A Valentine’s series for hampers, chocolate and tea, cut square for the feed.",
      clips: [
        { src: "/videos/work/fortnum-mason/fortnum-hamper.mp4", poster: "/videos/work/fortnum-mason/fortnum-hamper.jpg", label: "Hamper" },
        { src: "/videos/work/fortnum-mason/fortnum-chocolate.mp4", poster: "/videos/work/fortnum-mason/fortnum-chocolate.jpg", label: "Chocolate" },
        { src: "/videos/work/fortnum-mason/fortnum-tea.mp4", poster: "/videos/work/fortnum-mason/fortnum-tea.jpg", label: "Tea" },
      ],
    },
  },
  {
    slug: "ncr",
    industry: "Technology & finance",
    client: "NCR",
    sector: "Enterprise tech · Data and AI",
    year: "2021-2022",
    title: "Making NCR’s data and AI services easy to buy.",
    lead:
      "Films, brochures and web copy that turn complex enterprise services into a clear story.",
    services: ["Strategy", "Creative"],
    challenge:
      "NCR sells data, analytics and AI as a service to retailers, banks and restaurants. The services were powerful but hard to explain. Sales teams needed one clear story they could put in front of buyers, in every format a buyer meets.",
    approach:
      "We wrote and produced a proposition content system for NCR’s data and AI services. Three education films, each built on a tight script and storyboard. Two brochures that carry the same story into the sales room. Website copy for AI as a Service. One story, told the same way in every format a buyer meets.",
    // Box: films 174242081177, brochures 1022587168885 and 1022580195107, web copy 979733840638. 895298744498 is NCR's own briefing deck, not a workshop we ran. TikTok work was never delivered (Sam): not claimed.
    metrics: [
      { value: "3", label: "Education films on data and AI" },
      { value: "2", label: "Sales brochures for the AI services" },
      { value: "3", label: "Services explained: data, analytics and AI" },
    ],
    deliverables: [
      "Scaling Data and AI, AI as a Service, and Data and AI as a Service films",
      "Scaling Data and AI and AI as a Service brochures",
      "AI as a Service website copy",
      "Scripts and storyboards for every film",
    ],
    tools: ["Strategy", "Creative"],
    featured: false,
    accent: "slate",
    primitive: "wedge",
    imageSrc: "/images/work/ncr/ncr-brand-tile.jpg",
    imagePosition: "center",
    // Cuts from our three NCR education films (Box 1052240023863,
    // 1025363520411), picked at the footage sections, 360p preview.
    reel: {
      aspect: "16/9",
      eyebrow: "Films",
      title: "Data and AI, made human.",
      caption: "Education films that turn NCR’s data and AI services into stories about real stores and restaurants.",
      clips: [
        { src: "/videos/work/ncr/ncr-scaling-tech.mp4", poster: "/videos/work/ncr/ncr-scaling-tech.jpg", label: "Data and AI practice" },
        { src: "/videos/work/ncr/ncr-ai-processing.mp4", poster: "/videos/work/ncr/ncr-ai-processing.jpg", label: "AI as a Service" },
        { src: "/videos/work/ncr/ncr-scaling-kitchen.mp4", poster: "/videos/work/ncr/ncr-scaling-kitchen.jpg", label: "Insight to decision" },
        { src: "/videos/work/ncr/ncr-scaling-cafe.mp4", poster: "/videos/work/ncr/ncr-scaling-cafe.jpg", label: "In the restaurant" },
      ],
    },
  },
]

export const CASES: CaseStudy[] = ALL_CASES.filter((c) => c.enabled !== false)
export const CASES_BY_SLUG = new Map(CASES.map((c) => [c.slug, c]))
// Homepage order. Cases not yet in the list are skipped.
const FEATURED_ORDER = ["yamaha", "pedigree", "harken-sweets", "accenture"]
export const FEATURED_CASES = FEATURED_ORDER.map((slug) => CASES.find((c) => c.slug === slug)).filter(
  (c): c is CaseStudy => Boolean(c),
)

// Case work that started before 2025 shows no year anywhere on the site.
export function displayYear(year: string): string | null {
  const first = parseInt(year, 10)
  return Number.isFinite(first) && first >= 2025 ? year : null
}

export function getCase(slug: string): CaseStudy | undefined {
  return CASES_BY_SLUG.get(slug)
}
