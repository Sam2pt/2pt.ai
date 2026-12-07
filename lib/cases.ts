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

export const INDUSTRIES = ["Pet care", "Food & drink", "Technology & finance", "Professional services"] as const
export type Industry = (typeof INDUSTRIES)[number]

export type CaseStudy = {
  slug: string
  client: string
  /** Filter group on /work. */
  industry: Industry
  /** Extra filter groups the case also shows under on /work. */
  alsoIn?: Industry[]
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
  /** How the engagement ran, step by step (3 to 5 steps). */
  timeline?: { when: string; what: string }[]
  /** The one idea the work turned on, set large on the case page. */
  insight?: string
  /** Optional full-bleed image band with a big line over it, shown after the headline numbers. */
  spotlight?: { src: string; alt: string; position?: string; kicker: string; line: string }
  /** Optional animated diagram: several sources feeding one target (e.g. ad platforms into one metric). */
  flow?: { kicker: string; title: string; sources: string[]; target: string; targetNote?: string; caption: string }
  /** Optional marquee of outlets that covered the work. Names only. */
  press?: { label: string; outlets: string[] }
  /** Optional bento grids of finished work (stills or short mp4 loops). */
  galleries?: {
    eyebrow: string
    title: string
    caption: string
    items: {
      src: string
      alt: string
      poster?: string
      position?: string
      span?: "wide" | "tall" | "square"
      /** "contain" shows the whole frame on bg instead of cropping. */
      fit?: "cover" | "contain"
      bg?: string
    }[]
  }[]
  /** What happened: a results paragraph plus extra proof points beyond the headline three. */
  results?: { title: string; body: string; points?: { value: string; label: string }[] }
  /** Optional client logo, shown in place of the typed name on the homepage. */
  logo?: { src: string; width: number; height: number }
  /** Optional reel of vertical films as they ran in feed. */
  reel?: {
    /** Tile shape. Defaults to 9/16 (feed). */
    aspect?: "9/16" | "16/9" | "1/1" | "4/5"
    eyebrow: string
    title: string
    caption: string
    /** Films (mp4, with a poster) or stills (jpg/png); stills show as a grid. */
    clips: { src: string; poster?: string; label: string }[]
  }
  /** Soft-delete switch. Defaults to true. */
  enabled?: boolean
}

export type SiteScrollPage = { src: string; path: string; alt: string }

// Ordered by brand equity (Sam): the strongest names lead the /work grid.
const ALL_CASES: CaseStudy[] = [
  {
    slug: "accenture",
    industry: "Technology & finance",
    alsoIn: ["Professional services"],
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
      "Accenture bought Investit, a London research and benchmarking firm for asset managers, and relaunched it as Investment Management Business Insights. With it came a research portal used by over 600 paid members. The user base was strong but usage was infrequent. Mobile was hard to use. Notifications confused people. There was little content to bring members back. The portal had to meet the bar of the Accenture brand without making regular members relearn it.",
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
    insight: "Members came for one paper or one event. Every click before that was friction.",
    results: {
      title: "A portal rebuilt around what members came for.",
      body:
        "We rebuilt the portal for more than 600 paying members around discovery, search and a clear content taxonomy, on mobile, desktop and tablet. Then we launched it to members properly, with launch emails, flyers, a sales deck and social cards, so the new portal arrived with a reason to come back.",
      points: [
        { value: "4", label: "Launch channels: email, print, sales and social" },
      ],
    },
    // Pages from the AIMBI WordPress mockups (Box 710539691976), cropped to the screen.
    reel: {
      aspect: "16/9",
      eyebrow: "The portal",
      title: "Built around what members came for.",
      caption: "Login, homepage, events and the research library, designed to Accenture brand guidelines and built on WordPress.",
      clips: [
        { src: "/images/work/accenture/accenture-gallery-login.jpg", label: "Members area" },
        { src: "/images/work/accenture/accenture-gallery-home.jpg", label: "Homepage" },
        { src: "/images/work/accenture/accenture-gallery-events.jpg", label: "Events" },
        { src: "/images/work/accenture/accenture-gallery-member-login.jpg", label: "Members area, alternate" },
        { src: "/images/work/accenture/accenture-gallery-research.jpg", label: "Research and insights" },
        { src: "/images/work/accenture/accenture-gallery-research-detail.jpg", label: "Research library" },
      ],
    },
    timeline: [
      { when: "Research", what: "User workshops to set requirements and member expectations." },
      { when: "Strip back", what: "Non-essential features out. Discovery, search and taxonomy first." },
      { when: "Design", what: "UX and visual redesign to Accenture brand guidelines." },
      { when: "Build", what: "WordPress build with a development partner, tested, with user guides." },
      { when: "Launch", what: "Member launch with emails, flyers, a sales deck and social cards." },
    ],
  },
  {
    slug: "pedigree",
    industry: "Pet care",
    client: "Pedigree",
    brand: "Mars Petcare",
    sector: "Global petcare · Dog food",
    year: "2026",
    title: "Three films that sold Pedigree’s year to Europe.",
    lead:
      "Connect to Grow films taking Pedigree’s 2026 plans to every market, sales team and retailer.",
    services: ["Strategy", "Creative"],
    challenge:
      "Every year Mars Petcare sells its plans in to markets, sales teams and retail partners at Connect to Grow. For 2026 Pedigree had three stories to land at once: good food that does good, a plan to reignite oral care, and a push to win puppies from day one. Each needed to feel cinematic, European and fresh enough for a Gen Z and Millennial lens.",
    approach:
      "Three films, one voice. A Love Actually-style brand film answers the myths head on with Waltham science, then shows the good Pedigree does for shelter dogs. An oral care film reframes Dentastix as the simple, proven answer in a crowded aisle. A puppy film builds the full start-of-life ecosystem, from search to influencers to the new pack. Plus an ecosystem explainer for markets to reuse. Rebooked for the next cycle.",
    // 40M reach is Sam-supplied (not in Box); confirm what it measures. Films: Box 1798837825537 (scripts), 314371593150 (4K finals), rebook 369201633189.
    metrics: [
      { value: "40M", label: "Reach" },
      { value: "3", label: "Connect to Grow films for 2026" },
      { value: "Rebooked", label: "For the 2027 plan" },
    ],
    deliverables: [
      "Megabrand film: good food that does good",
      "Reigniting Oral Care film for Dentastix",
      "Start-of-life puppy film and ecosystem explainer",
      "Scripts, visual flows and edits through client approval",
      "2027 Oral Care Connect to Grow film, in production",
    ],
    tools: ["Creative"],
    featured: false,
    accent: "amber",
    primitive: "contour",
    slideLayout: "asymmetric",
    imageSrc: "/images/work/pedigree/pedigree-spaniel-chew.jpg",
    imagePosition: "center 40%",
    secondaryImageSrc: "/images/work/pedigree/pedigree-retriever-dentastix.jpg",
    // Cuts from our 2026 Connect to Grow finals (Box 1819679939735, 1819685716215, 1821832502135) and ecosystem explainer (1820774221942), 360p preview. Mars source footage and BBDO's TV spot excluded.
    reel: {
      aspect: "16/9",
      eyebrow: "Films",
      title: "Three stories, one voice.",
      caption: "Cuts from the 2026 Connect to Grow films for brand, oral care and puppies, plus the ecosystem explainer.",
      clips: [
        { src: "/videos/work/pedigree/pedigree-megabrand.mp4", poster: "/videos/work/pedigree/pedigree-megabrand.jpg", label: "Megabrand film" },
        { src: "/videos/work/pedigree/pedigree-oral-care.mp4", poster: "/videos/work/pedigree/pedigree-oral-care.jpg", label: "Oral Care film" },
        { src: "/videos/work/pedigree/pedigree-pome.mp4", poster: "/videos/work/pedigree/pedigree-pome.jpg", label: "Puppy film" },
        { src: "/videos/work/pedigree/pedigree-ecosystem.mp4", poster: "/videos/work/pedigree/pedigree-ecosystem.jpg", label: "Ecosystem explainer" },
      ],
    },
    insight: "Connect to Grow is where Pedigree’s year gets sold. The films have to do the selling.",
    results: {
      title: "Booked again for the next cycle.",
      body:
        "Three films and an ecosystem explainer, approved in 4K for every market. The brand film tackled the myths with Waltham science and showed the good Pedigree does for shelter dogs. The oral care film made Dentastix the simple answer. The puppy film mapped the whole start of life. Mars booked us again for the 2027 oral care film.",
    },
    timeline: [
      { when: "Brief", what: "Three stories for Connect to Grow: brand, oral care and puppies." },
      { when: "Scripts", what: "Scripts and visual flows through client review." },
      { when: "Films", what: "Three films and an ecosystem explainer, approved in 4K." },
      { when: "Rebooked", what: "Back for the 2027 oral care film." },
    ],
  },
  {
    slug: "yamaha",
    industry: "Technology & finance",
    client: "Yamaha Music",
    sector: "Music · Global always-on and launch",
    year: "2022-2026",
    title: "96 million impressions in a month for Yamaha Music.",
    lead:
      "Always-on global social across 16 markets, big campaign moments and the launch of Yamaha Music School Online.",
    services: ["Strategy", "Creative", "Media", "SEO"],
    challenge:
      "Yamaha Music talks to musicians in dozens of countries from one global account. Content had to travel across languages and cultures. Budget had to work in markets with very different costs. Then a trusted in-person school went online for the first time, in English and Japanese, and needed to be found from day one.",
    approach:
      "One always-on engine. A content calendar built on Yamaha’s own stories, from the factory floor to its artists. Full-funnel boosting run every day, not four days a week, and split by market so India drives scale and Western markets drive intent. Campaign moments on Meta and YouTube, like the International Day of Persons with Disabilities. Then search and AI discovery for Yamaha Music School Online, wired into analytics from the first click.",
    // Hero metric now leads with the real 2.2M monthly organic reach
    // pulled from the Yamaha Always On April 2025 Organic Performance
    // Report (Box file 1881783841455). Asterisk removed — this is real.
    // Box 1743445527642 (Q3 report: 81.5m impressions, 16 countries), 1729651079100 (608,646 YouTube views vs 429,692 forecast), 1881783841455 (2.2M organic, global account). The 2.2M is the global account, not the online school, hence the broader framing.
    // Box: IWD 2024 campaign report 1506232655804 (96.2M impressions, 64.2M unique reach, 18 markets, 11.4M YouTube views at ~$0.0025, 950.5K clicks at 2.74% CTR), Q3 report 1743445527642, IDPD 1729651079100, April 2025 1881783841455.
    metrics: [
      { value: "96.2M", label: "Impressions in one campaign month, 18 markets" },
      { value: "11.4M", label: "YouTube views at a quarter of a cent each" },
      { value: "81.5M", label: "Impressions from one quarter of boosting" },
    ],
    deliverables: [
      "Always-on social content and community for Yamaha Music Global",
      "Full-funnel boosting across 16 markets",
      "International Day of Persons with Disabilities campaign on Meta and YouTube",
      "International Women’s Day campaigns",
      "SEO, GEO and SEM for Yamaha Music School Online in English and Japanese",
      "GA4 tracking and event dictionary for the new school",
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
    insight: "One global account, sixteen markets. India for scale, Western markets for intent.",
    results: {
      title: "A global account that moves millions.",
      body:
        "The International Women’s Day campaign reached 64.2 million people across 18 markets in a single month, with 96.2 million impressions on Meta and YouTube. YouTube views came in at about a quarter of a cent each, and the Meta traffic campaign drove 950,500 clicks. Day to day, moving boosting from four days a week to every day delivered 81.5 million impressions in a quarter, and the International Day of Persons with Disabilities film beat its YouTube forecast by 42%. Organic reach held at 2.2 million a month with no paid support.",
      points: [
        { value: "64.2M", label: "People reached in one campaign month" },
        { value: "950.5K", label: "Clicks from the Meta traffic campaign" },
        { value: "+42%", label: "YouTube views above forecast on the IDPD film" },
        { value: "2.2M", label: "Monthly organic reach, no paid support" },
      ],
    },
    timeline: [
      { when: "Always on", what: "A global content calendar, from the factory floor to the artists." },
      { when: "Every day", what: "Boosting moved from four days a week to every day, split by market." },
      { when: "Campaigns", what: "International Women’s Day across 18 markets: 96.2 million impressions in a month." },
      { when: "Launch", what: "Search and AI discovery for Yamaha Music School Online, in English and Japanese." },
    ],
  },
  {
    slug: "moments-of-space",
    industry: "Technology & finance",
    client: "Moments of Space",
    sector: "Wellness tech · Celebrity app launch",
    year: "2024",
    title: "Gwyneth Paltrow’s app launch, read live across every channel.",
    lead:
      "Gwyneth Paltrow came on as co-owner. We built the analytics that showed what was really driving downloads.",
    challenge:
      "Moments of Space was relaunching as the eyes-open meditation app, with AI-personalised sessions, a walking mode and Gwyneth Paltrow joining as co-owner and global community director. A celebrity launch draws attention everywhere at once: press, podcasts, paid social and the app stores. Spend would run across five ad platforms. The team needed to know which of it was turning attention into downloads, and fast.",
    approach:
      "We built one launch dashboard in Looker Studio, pulling Meta, Google Ads, TikTok, Apple Search Ads and Google Play into a single view, with app downloads as the north star and an overview the founders could put in front of investors. Every launch asset, from the Gwyneth-led films to the static adapts, could be read against the same number. Then we wrote an actionable insight report: what each channel was really delivering, and where the next dollar should go.",
    services: ["Customer intelligence", "Technology"],
    // Box: invoice 2171389972771 (Dashboard Development and Actionable Insight Report), dashboard spec 1488195681408. Paltrow co-owner, launch 13 Mar 2024: PR Newswire.
    // No download figures are public or in Box: none claimed. App Store screenshots are the client's product, used as the visual.
    // Coverage confirmed: Guardian, Telegraph, TechRadar, Elle, InStyle, Grazia, The Drum (7+).
    // Paltrow co-owner with equity and a role in strategy: The Drum (3 Apr 2024); co-owner and global community director: The Guardian; launch 13 Mar 2024: PR Newswire.
    metrics: [
      { value: "5 → 1", label: "Ad platforms into one live view of downloads" },
      { value: "US + UK", label: "Launched the same day, every channel read together" },
      // Same-day US and UK release: press release (Box 1493475860992).
      { value: "7+", label: "Titles covered the launch, from The Guardian to The Drum" },
    ],
    deliverables: [
      "Launch dashboard spec and build in Looker Studio",
      "Meta, Google Ads, TikTok, Apple Search Ads and Google Play in one view",
      "Download-led KPI framework",
      "Actionable insight report",
    ],
    tools: ["Customer intelligence"],
    featured: false,
    accent: "rose",
    primitive: "orb",
    slideLayout: "split",
    imageSrc: "/images/work/moments-of-space/mos-gwyneth-shoot.jpg",
    imagePosition: "center 35%",
    secondaryImageSrc: "/images/work/moments-of-space/mos-gp-ripple.jpg",
    insight: "Celebrity buys attention everywhere at once. The hard part is knowing which attention turns into a download.",
    // Launch shoot image is the client's (Box 257424524584); coverage list confirmed by web research.
    spotlight: {
      src: "/images/work/moments-of-space/mos-gwyneth-shoot.jpg",
      alt: "Gwyneth Paltrow on the Moments of Space launch shoot",
      position: "center 30%",
      kicker: "Launch day",
      line: "Gwyneth Paltrow joins as co-owner. The app goes live everywhere at once.",
    },
    flow: {
      kicker: "What we built",
      title: "Five ad platforms. One number that mattered.",
      sources: ["Meta", "Google Ads", "TikTok", "Apple Search Ads", "Google Play"],
      target: "App downloads",
      targetNote: "North star",
      caption:
        "One Looker Studio dashboard read every launch channel against the same number, so spend could follow the channels and creative that were turning attention into downloads.",
    },
    press: {
      label: "The launch, as covered by",
      outlets: ["The Guardian", "The Telegraph", "The Drum", "TechRadar", "Elle", "InStyle", "Grazia"],
    },
    results: {
      title: "Every channel, one number.",
      body:
        "The launch landed with Gwyneth Paltrow front and centre, and coverage from The Guardian, The Telegraph and The Drum to TechRadar, Elle, InStyle and Grazia. Behind it, every platform reported into one view, so the team could see which channels and which creative were turning that attention into downloads, and act on it.",
      points: [
        { value: "3", label: "Creative routes read side by side: Open your eyes, Awareness of Sound, Any moment" },
        // Box From Clients folder: 13 podcast Q&A topics, each cut 1:1 and 9:16.
        { value: "13", label: "Gwyneth Q&A topics in the launch, each cut for every platform" },
      ],
    },
    // Launch creative supplied by the client (Box 251167739669 From Clients): the campaign we measured, not ours.
    // Clips are 9s cuts from Box's 360p previews.
    reel: {
      aspect: "4/5",
      eyebrow: "The launch we measured",
      title: "Open your eyes to a new reality.",
      caption:
        "The Moments of Space team’s launch: hero film, Gwyneth’s welcome, the podcast Q&A series, the app itself and the shoot behind it. Every piece reported into one dashboard.",
      clips: [
        { src: "/videos/work/moments-of-space/mos-hero-cut.mp4", poster: "/videos/work/moments-of-space/mos-hero-cut.jpg", label: "Hero film" },
        { src: "/videos/work/moments-of-space/mos-welcome-selfie.mp4", poster: "/videos/work/moments-of-space/mos-welcome-selfie.jpg", label: "Gwyneth’s welcome" },
        { src: "/images/work/moments-of-space/mos-ad-open-your-eyes.jpg", label: "Open your eyes" },
        { src: "/videos/work/moments-of-space/mos-podcast-creativity.mp4", poster: "/videos/work/moments-of-space/mos-podcast-creativity.jpg", label: "Podcast Q&A: creativity" },
        { src: "/images/work/moments-of-space/mos-ad-awareness-of-sound.jpg", label: "Awareness of Sound, read by Gwyneth Paltrow" },
        { src: "/videos/work/moments-of-space/mos-app-tour.mp4", poster: "/videos/work/moments-of-space/mos-app-tour.jpg", label: "Inside the app" },
        { src: "/videos/work/moments-of-space/mos-behind-scenes.mp4", poster: "/videos/work/moments-of-space/mos-behind-scenes.jpg", label: "Behind the scenes" },
        { src: "/images/work/moments-of-space/mos-ad-any-moment.jpg", label: "Meditate in any moment" },
      ],
    },
    timeline: [
      { when: "Spec", what: "Launch dashboard spec across five ad platforms." },
      { when: "Build", what: "Looker Studio dashboard with app downloads as the north star." },
      { when: "Launch", what: "Gwyneth Paltrow unveiled as co-owner. The US and UK go live the same day." },
      { when: "Insight", what: "Actionable report: what each channel delivered and where to spend next." },
    ],
  },
  {
    slug: "fortnum-mason",
    industry: "Food & drink",
    client: "Fortnum & Mason",
    sector: "Luxury retail · Heritage",
    year: "2021-2023",
    title: "A $4.3M Christmas for Fortnum’s, sold in the feed.",
    lead:
      "Full-funnel paid social for a brand more than 300 years old, from Valentine’s to Christmas.",
    services: ["Creative", "Media"],
    challenge:
      "Fortnum’s owns Christmas. So does every other brand in December. The brand needed paid social that could stand up to the big festive campaigns, keep a three-century-old voice intact and still sell hampers, advent calendars and crackers at volume. Every moment in the year, from Valentine’s to Christmas, had to pay its way.",
    approach:
      "One full-funnel Meta engine run across the Fortnum’s calendar. For Christmas, an advent calendar lead-gen campaign from August. Then Win Christmas and Makers of Merriment video, a free delivery push, and dynamic prospecting and retargeting through to New Year. Video won the attention. Retargeting closed the sale. For Valentine’s we cut upper-funnel spend by more than two thirds and purchases still rose, from 53 to 94. Reported every week.",
    // Box 1124899606230 (Christmas 2022 paid social report): £3.6m revenue on £296k spend (= $4.36M at the Dec 2022 rate of ~1.21, shown as $4.3M), retargeting ROAS 22.42, 9.6m reach 20 Oct to 31 Dec. Valentine's: Box 1174868009573.
    metrics: [
      { value: "$4.3M", label: "Christmas revenue from paid social" },
      { value: "22.4x", label: "ROAS on Christmas retargeting" },
      { value: "9.6M", label: "People reached in ten weeks" },
    ],
    deliverables: [
      "Christmas paid social: Win Christmas, Makers of Merriment and free delivery",
      "Advent calendar lead generation, 6.1k leads",
      "Dynamic prospecting and retargeting through peak",
      "Valentine’s animated video series",
      "Coronation Campaign activation",
      "Weekly performance reporting",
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
    insight: "Video won the attention. Retargeting closed the sale.",
    results: {
      title: "Christmas, paid for many times over.",
      body:
        "Between 20 October and 31 December the Christmas programme reached 9.6 million people with 98 million impressions on about $358,000 of spend, and drove $4.3M in revenue. The advent calendar campaign alone brought in 6,100 leads and 631 purchases. Makers of Merriment reached 4 million people. For Valentine’s, spend at the top of the funnel fell by 71% and purchases still rose, from 53 to 94.",
      points: [
        { value: "98M", label: "Impressions, October to December" },
        { value: "6.1k", label: "Advent calendar leads, 631 purchases" },
        { value: "4M", label: "People reached by Makers of Merriment" },
        { value: "+77%", label: "Valentine’s purchases on 71% less upper-funnel spend" },
      ],
    },
    timeline: [
      { when: "August", what: "Advent calendar lead gen opens the season." },
      { when: "20 October", what: "Christmas video and dynamic prospecting go live." },
      { when: "December", what: "Free delivery push and retargeting through peak." },
      // Box 1124900823029 p8 (Winter & NYE Promo report, ours): 9.41x Meta ROAS, lower funnel.
      { when: "January", what: "Winter sale retargeting returns 9.4x on Meta." },
      { when: "February", what: "Valentine’s series, with upper-funnel spend cut by 71%." },
    ],
  },
  {
    slug: "dreamies",
    industry: "Pet care",
    client: "Dreamies",
    brand: "Mars Petcare",
    sector: "Global petcare · Cat treats",
    year: "2026",
    title: "Building Dreamies a future-proof store on Amazon.",
    lead:
      "A modular Amazon Brand Store and A+ system, the photography that feeds it, and updates SKU by SKU as packs change. Plus the Connect to Grow films Mars books back.",
    services: ["Creative", "Strategy"],
    // Amazon: PET2301 (folder 187026509023), concept rounds V01 to V07, final assets 216040276843 (Osaka Labs, now 2PT).
    // Shoot: PET2104 Dreamies & Whiskas E-content (144868643887), two days, approved Dreamies finals 155905420695.
    challenge:
      "Amazon is where the product page is the shelf, and where more cat owners buy treats every year. Dreamies needed more than a refresh. It needed an e-commerce setup that could grow with the range, so new flavours, packs and formats slot in without starting again. And the brand’s one promise, cats can’t resist it, had to show up in every module.",
    approach:
      "We built it as a system. First the library: a two-day shoot across fifteen set-ups gave Dreamies, Creamy and Meaty Sticks more than 110 approved images of real cats who can’t resist. Then the store: a modular Brand Store and A+ content, designed over seven rounds from wireframe to final, with range, texture and Subscribe & Save modules and animated hero, kibble and snack films. New ranges slot into the same modules, and when packs change we re-retouch the imagery SKU by SKU. Each year we also cut the Connect to Grow films that take the plan to markets and retailers.",
    metrics: [
      { value: "110+", label: "Approved high-res images from a two-day cat shoot" },
      { value: "10", label: "Product ranges designed into the Amazon store and A+ content" },
      { value: "7", label: "Design rounds, wireframe to a modular store" },
    ],
    deliverables: [
      "Amazon Brand Store and A+ content design, seven rounds to final",
      "Animated hero, kibble and snack films for Amazon",
      "Range, texture and Subscribe & Save modules",
      "Two-day cat and product photoshoot, fifteen set-ups",
      "Pack-update retouching, SKU by SKU",
      "Connect to Grow hype films and cut-downs",
    ],
    tools: ["Creative"],
    featured: false,
    accent: "rose",
    primitive: "orb",
    slideLayout: "takeover",
    imageSrc: "/images/work/dreamies/dreamies-shoot-guilty-kitten.jpg",
    imagePosition: "center 40%",
    secondaryImageSrc: "/images/work/dreamies/dreamies-shoot-cat-on-lap.jpg",
    insight: "Don’t design pages. Design a system the next ten products can slot into, and fill it with cats who can’t resist.",
    spotlight: {
      src: "/images/work/dreamies/dreamies-shoot-window-lick.jpg",
      alt: "A ginger cat licking the window behind a pack of Dreamies",
      position: "center 45%",
      kicker: "The shoot",
      line: "Two days. Fifteen set-ups. More than 110 cats who can’t resist.",
    },
    galleries: [
      {
        eyebrow: "Amazon",
        title: "A modular store, built to grow.",
        caption:
          "Dreamies’ Brand Store and A+ content as a set of modules: range banners, texture panels, lifestyle tiles from our shoot and animated films. New flavours and packs slot in without a redesign.",
        items: [
          { src: "/images/work/dreamies/dreamies-amazon-range.jpg", alt: "Explore all our irresistible treats range banner", span: "wide", fit: "contain", bg: "#FCD800" },
          { src: "/images/work/dreamies/dreamies-amazon-cats-cant-resist.jpg", alt: "Cats Can’t Resist lifestyle tile with the Variety Snack Box" },
          { src: "/images/work/dreamies/dreamies-amazon-textures.jpg", alt: "Textures and flavours cats can’t resist panel" },
          { src: "/videos/work/dreamies/dreamies-amazon-snack.mp4", poster: "/videos/work/dreamies/dreamies-amazon-snack.jpg", alt: "Animated snack film: crunchy outside, soft inside", span: "wide", fit: "contain", bg: "#F9DA06" },
        ],
      },
      {
        eyebrow: "Photography",
        title: "Real cats. Real reactions.",
        caption:
          "Fifteen set-ups over two days across Dreamies, Creamy and Meaty Sticks. The library feeds Amazon, e-commerce and social, and we keep it current as packs change.",
        items: [
          { src: "/images/work/dreamies/dreamies-shoot-blue-bed.jpg", alt: "Cats on a blue bed with a Dreamies tub", span: "tall", position: "center 40%" },
          { src: "/images/work/dreamies/dreamies-shoot-kitten-couch.jpg", alt: "A kitten on the couch with a pack of Dreamies", span: "wide" },
          { src: "/images/work/dreamies/dreamies-shoot-hunting-pack.jpg", alt: "A cat stalking a pack of Dreamies", span: "wide" },
        ],
      },
    ],
    // Cuts from our Double Dreamies Connect to Grow film and cut-down (Box 1490705310118, 1490710067128), 360p preview. Mars' Chill & Play ad excluded.
    reel: {
      aspect: "16/9",
      eyebrow: "Connect to Grow",
      title: "Loud, bold, irresistible.",
      caption: "Cuts from the Double Dreamies Connect to Grow film and its cut-downs: two minutes, no voiceover, built to sell the plan in the room.",
      clips: [
        { src: "/videos/work/dreamies/dreamies-ambition.mp4", poster: "/videos/work/dreamies/dreamies-ambition.jpg", label: "A bold ambition" },
        { src: "/videos/work/dreamies/dreamies-double.mp4", poster: "/videos/work/dreamies/dreamies-double.jpg", label: "Double Dreamies" },
        { src: "/videos/work/dreamies/dreamies-loved-by-cats.mp4", poster: "/videos/work/dreamies/dreamies-loved-by-cats.jpg", label: "Loved by cats" },
      ],
    },
    results: {
      title: "An Amazon setup that grows with the range.",
      body:
        "Ten ranges now sit in one modular store, fed by a library of our own photography. New packs and flavours slot in without a redesign, and the imagery stays current SKU by SKU. The same team cuts the Connect to Grow films that take the brand into the room each year, and Mars keeps booking them.",
      points: [
        { value: "15", label: "Shoot set-ups across Dreamies, Creamy and Meaty Sticks" },
        { value: "3", label: "Connect to Grow film cycles briefed by Mars" },
      ],
    },
    timeline: [
      { when: "The library", what: "Two days, fifteen set-ups, more than 110 approved images." },
      { when: "The store", what: "A modular Brand Store and A+ system, seven rounds to final." },
      { when: "Pack updates", what: "New packs slot in, imagery re-retouched SKU by SKU." },
      { when: "Connect to Grow", what: "Hype films that sell each year’s plan to markets and retailers." },
    ],
  },
  {
    slug: "clifford-chance",
    // Fit note: legal services. Closest of the three groups, but not a natural home.
    industry: "Professional services",
    client: "Clifford Chance",
    sector: "Law firm · Sector films",
    // Box: SOW 1768636677006 (4 Feb 2025); sector exports March 2025; rebrand mockups 2051347283764 (19 Nov 2025);
    // Consumer Goods & Retail script 2044203183795 (Nov to Dec 2025). Earlier script work (Box 1607721940187) is dated 2024, so kept out of copy.
    year: "2025",
    title: "Putting a global law firm’s sector leads on film.",
    lead:
      "A film system for Clifford Chance’s sector strategy. Interviews with sector leads, cut a film per sector.",
    // Box 1607721940187: CC@40 strategy, "We see the future faster and make it happen", sector leads across
    // Energy & Resources, Infrastructure, Healthcare & Life Sciences, TMT, Financial Services, Real Estate, Industrials,
    // Transport & Mobility, Entertainment & Sports, Consumer Goods & Retail (10 sectors).
    challenge:
      "Clifford Chance reorganised around ten sectors, from Energy & Resources to Consumer Goods & Retail. Each had a new sector lead. The firm needed people inside and out to know who they were and what each sector does. Lawyers are busy. The films had to be quick to make, easy to approve and consistent from one sector to the next.",
    // Box 1607721940187: leadership script, FaceTime-call device. Box 1768636677006: pre-production and script refinement,
    // one-day onsite London shoot, two-camera setup, 4-5 participants, V1 then three structured feedback rounds, 3-4 min final.
    // Box 1798913680477 etc.: sector films cut from interviews (folder Exports/Interviews). Box 2051347283764: rebrand mockups.
    approach:
      "We wrote the scripts and built a repeatable format. Sector leads on camera, in their own words. The launch shoot ran four days in London: fifteen interviews with thirteen sector leads, a senior associate and hero talent, plus a day of hero scenes. After that, each new sector fit a one-day shoot. Two cameras. Four or five people per shoot. Then a first cut and three set rounds of feedback, so sign-off never drifted. Each sector got its own film in the same look. When the brand changed, we mocked up the films in the new identity and kept the system going.",
    services: ["Strategy", "Creative", "Brand"],
    // Scope metrics, not results. Box Pending Approval folder 286673300736 holds six sector films:
    // 1798922036473, 1798912938978, 1798909395915, 1795660077031, 1798913680477, 1795684648228. SOW 1768636677006.
    metrics: [
      { value: "6", label: "Sector films in the first wave" },
      { value: "10", label: "Sectors, one film format for all" },
      // Box 1668711198188 (Sectors Check List): 4-day London shoot, 15 interview slots, 13 sector leads.
      { value: "13", label: "Sector leads interviewed in a four-day launch shoot" },
    ],
    deliverables: [
      "Scripts and pre-production",
      "Onsite interview shoots with sector leads",
      "One film per sector, in a shared format",
      "A 3 to 4 minute sector film from a single shoot day",
      "Subtitled versions",
      "Rebrand mockups for the film system",
    ],
    tools: ["Strategy", "Creative", "Brand"],
    featured: false,
    accent: "slate",
    primitive: "spire",
    slideLayout: "cinematic",
    insight: "A format, not a one-off. Every new sector slots straight in.",
    results: {
      title: "One format. Ten sectors to cover.",
      // No performance data in Box. Scope only. Subtitles folder 328625908615; rebrand folder 346582675096;
      // Consumer Goods & Retail script 2044203183795.
      body:
        "Six sector films shipped in the first wave: Energy & Resources, Entertainment & Sports, Financial Services, Healthcare & Life Sciences, Infrastructure and TMT. Subtitled versions followed. When Clifford Chance refreshed its brand, we mocked the films up in the new identity. Work then moved on to the next sector, Consumer Goods & Retail.",
      points: [
        { value: "3 to 4 min", label: "Final film from one shoot day" },
        { value: "4 to 5", label: "People on camera per shoot" },
      ],
    },
    // Box 1768636677006 (SOW timeline); exports created 10 Mar; 2051347283764 (Nov); 2044203183795 (Dec).
    timeline: [
      { when: "October", what: "Four-day launch shoot in London. Fifteen interviews." },
      { when: "February", what: "Scope signed. Kickoff and script refinement." },
      { when: "Late February", what: "One-day onsite shoot in London." },
      { when: "March", what: "Six sector films exported for approval." },
      { when: "November", what: "Films mocked up in the new brand identity." },
      { when: "December", what: "Script for the Consumer Goods & Retail film." },
    ],
    imageSrc: "/images/work/clifford-chance/cc-slogan-portrait.jpg",
    imagePosition: "center",
    secondaryImageSrc: "/images/work/clifford-chance/cc-hero-stamp.jpg",
    // Cuts from our Sector Launch hero film V03 (Box 1807725829471), 360p preview.
    reel: {
      aspect: "16/9",
      eyebrow: "The films",
      title: "The secret’s in the sectors.",
      caption: "Cuts from the sector launch hero film: the people, the strategy, and the sector films it opened.",
      clips: [
        { src: "/videos/work/clifford-chance/cc-shaping-our-future.mp4", poster: "/videos/work/clifford-chance/cc-shaping-our-future.jpg", label: "Shaping our future" },
        { src: "/videos/work/clifford-chance/cc-teamwork.mp4", poster: "/videos/work/clifford-chance/cc-teamwork.jpg", label: "Teamwork" },
        { src: "/videos/work/clifford-chance/cc-sector-focused.mp4", poster: "/videos/work/clifford-chance/cc-sector-focused.jpg", label: "Sector focused" },
        { src: "/videos/work/clifford-chance/cc-sector-films.mp4", poster: "/videos/work/clifford-chance/cc-sector-films.jpg", label: "Every sector, on film" },
      ],
    },
  },
  {
    slug: "cesar-tripadvisor",
    industry: "Pet care",
    client: "Cesar",
    brand: "Mars Petcare",
    sector: "Dog food · Purpose partnership",
    // Box folder PET2503_Purpose Campaign_ Cesar x Trip Advisor (322083959183); exports May and June 2025.
    year: "2025",
    title: "Telling Cesar and Tripadvisor’s dog-friendly travel story in one film.",
    lead:
      "The engagement film for a Mars and Tripadvisor partnership. One pet parent’s problem, solved on screen.",
    // Box brief 1868969601358: convey the emotion behind the partnership; Cesar's purpose is a dog-friendly world;
    // show the user journey into the Tripadvisor hub; "pet friendly hotels" is the top pet parent search; brand goals
    // awareness and trust, engage young pet parents; 360 support plan as a helicopter view only.
    challenge:
      "Cesar partnered with Tripadvisor to make travel easier for people with dogs. The gap was real. Almost three in four US Tripadvisor users own a pet, yet under 1% of US restaurants on the site were listed as pet-friendly. The brief was a film to win the room. Not a campaign walkthrough. It had to make people feel the problem, a pet parent leaving the dog behind, then show the fix. A quick look at the wider activation could follow, but only if it earned its place.",
    // Box script 1868970643144: six scenes. Problem, partnership, hub in action, 360 activation tiles
    // (CRM, in-store POS, influencers, PR, Amazon banners, website purpose tab), call to action, "Together is better".
    // Box 1876259687271 / 1877044432563 / 1877045432858 / 1876282376825: mobile hub walkthrough exports.
    approach:
      "We wrote it as one journey. A sad goodbye at the door. A search for dog-friendly hotels. Then the Cesar hub on Tripadvisor, with hotels, restaurants, trails and beaches that welcome dogs. We built the hub walkthrough as a mobile screen animation, cut in black and white versions for the edit. The wider activation got one fast montage. The film closes on the line Together is better.",
    services: ["Strategy", "Creative"],
    // Scope metrics. Script 1868970643144 (6 scenes); exports folder 323438325513 (V03 1880876687754, V04 1889171344425;
    // four hub walkthrough files).
    // Partnership-level results, not ours alone: WARC, MMA Smarties North America Silver
    // (https://www.warc.com/article/cesar-tripadvisor-promote-dog-friendly-travel-f181154ba8f64936b07ce8842b03a316).
    // Context stats: Mars release 21 May 2024 (GWI 2023; 5,000 of 746,000 US restaurants pet-friendly).
    metrics: [
      { value: "5M", label: "Pet parents reached by the partnership’s Tripadvisor hub" },
      { value: "40k", label: "Trips planned through the hub" },
      { value: "<1%", label: "Of US restaurants on Tripadvisor listed as pet-friendly" },
    ],
    deliverables: [
      "Script and scene-by-scene visual plan",
      "Together Is Better engagement film",
      "Mobile walkthrough of the Tripadvisor hub",
      "Activation montage: CRM, in-store, influencers, PR, Amazon and web",
    ],
    tools: ["Strategy", "Creative"],
    featured: false,
    accent: "rose",
    primitive: "orb",
    slideLayout: "takeover",
    // Box brief 1868969601358: "bringing the right emotions into the room".
    insight: "Lead with the dog left at home. The partnership sells itself after that.",
    results: {
      title: "A partnership that went on to win.",
      // No performance data in Box. Scope only. Exports: hub walkthrough 28 May 2025; V04 10 June 2025.
      body:
        "The film follows the brief’s order. Problem first, then the fix, then a fast look at the wider activation. The hub walkthrough was made as a standalone mobile animation, so the partnership could show the product itself, not a slide about it. Final cut delivered in June. The partnership has since taken Silver at the MMA Smarties North America. Its reported results are below.",
      points: [
        { value: "14%", label: "Sales lift on a new product launched through Amazon" },
        { value: "Silver", label: "MMA Smarties North America" },
      ],
    },
    // Box 1868969601358 (brief), 1868970643144 (script), 1876259687271 (28 May), 1889171344425 (10 June).
    timeline: [
      { when: "Brief", what: "Win the room. Emotion first, campaign detail second." },
      { when: "Script", what: "Six scenes, from the pet parent problem to the rallying call." },
      { when: "Late May", what: "Mobile hub walkthrough animated and exported." },
      { when: "June", what: "Together Is Better final cut delivered." },
    ],
    imageSrc: "/images/work/cesar-tripadvisor/cesar-kv.jpg",
    imagePosition: "78% center",
    secondaryImageSrc: "/images/work/cesar-tripadvisor/cesar-banner.jpg",
    // Cuts from our film V04 (Box 1889171344425) and Tripadvisor hub walkthroughs (Box 1876259687271, 1877044432563), 360p preview.
    reel: {
      aspect: "16/9",
      eyebrow: "The film",
      title: "Together is better.",
      caption: "Cuts from the film and the Tripadvisor hub walkthroughs we made for it.",
      clips: [
        { src: "/videos/work/cesar-tripadvisor/cesar-pet-parents.mp4", poster: "/videos/work/cesar-tripadvisor/cesar-pet-parents.jpg", label: "No pets allowed" },
        { src: "/videos/work/cesar-tripadvisor/cesar-dog-friendly.mp4", poster: "/videos/work/cesar-tripadvisor/cesar-dog-friendly.jpg", label: "A more dog-friendly world" },
        { src: "/videos/work/cesar-tripadvisor/cesar-city-guides.mp4", poster: "/videos/work/cesar-tripadvisor/cesar-city-guides.jpg", label: "City guides" },
        { src: "/videos/work/cesar-tripadvisor/cesar-hub-1.mp4", poster: "/videos/work/cesar-tripadvisor/cesar-hub-1.jpg", label: "Tripadvisor hub" },
        { src: "/videos/work/cesar-tripadvisor/cesar-partnership.mp4", poster: "/videos/work/cesar-tripadvisor/cesar-partnership.jpg", label: "Cesar x Tripadvisor" },
      ],
    },
  },
  {
    slug: "extra-refreshers",
    industry: "Food & drink",
    client: "Extra",
    brand: "Mars Wrigley",
    sector: "Confectionery · Gen Z social",
    // Box 830368523041 (Osaka Labs report, 18/6/2021) and 890064602156 (efficacy report, 26/11/2021). Hidden by displayYear.
    year: "2021",
    title: "Launching Extra Refreshers to 300,000 more people than forecast.",
    lead:
      "Social campaigns for Extra Refreshers in Ireland, built on reactive content and weekly optimisation.",
    // Box 830368523041 p10: grow category penetration and awareness, build a cool presence with Ireland's Gen Z,
    // promote engagement, refresh the on-the-go occasion. 8 weeks of in-feed and Stories on Facebook and Instagram.
    challenge:
      "Mars Wrigley wanted Extra Refreshers to grow in Ireland. The job was penetration and awareness, and a brand Gen Z would think was cool. The brief also asked to refresh the on-the-go moment. It had to happen in eight weeks of in-feed and Stories on Facebook and Instagram, judged on reach, impressions, engagement and CPM.",
    // Box 830368523041 p11-13: product content (Peppermint, Spearmint; listed as current assets) plus reactive content
    // (Beach, Restaurant) made by us; media plan 29/03 to 23/05, weekly optimisation, frequency cut by excluding engagers.
    // Box 890064602156: Autumn re-run, spend cap through Black Friday and early Christmas CPM inflation.
    approach:
      "We ran the brand’s product assets next to reactive content we made for the moment. Beach. Restaurant. Real occasions. We planned the media, then optimised it every week. When reactive content pulled ahead, we gave it more placements and made more of it. We cut frequency by excluding people who had already engaged. In the Autumn re-run we capped spend while CPMs rose ahead of Black Friday.",
    services: ["Strategy", "Creative", "Media"],
    // Box 830368523041 p14: "300k+ more reach than forecast", "509k+ engagements", "+733.09% reactive engagement after new in-feed placements".
    metrics: [
      { value: "300k+", label: "More people reached than forecast" },
      { value: "509k+", label: "Engagements across the eight weeks" },
      { value: "+733%", label: "Engagement on reactive content after new in-feed placements" },
    ],
    deliverables: [
      "Eight-week Facebook and Instagram media plan",
      "Reactive social content: Beach and Restaurant",
      "In-feed and Stories campaign build and management",
      "Weekly optimisation and frequency control",
      "Campaign report and Autumn efficacy report",
    ],
    tools: ["Strategy", "Creative", "Media"],
    featured: false,
    accent: "green",
    primitive: "arc",
    slideLayout: "oversize-metric",
    // Box 830368523041 p15: a mix of influencer and branded content works best; reactive, evolving content.
    insight: "Reactive content beat product shots. So we made more of it.",
    results: {
      title: "Three quarters of the reach on two thirds of the budget.",
      // Box 830368523041 p14: +602.24% reactive reach after extra placements and content; Instagram key for Gen Z.
      // Box 890064602156: Autumn had 31% less budget and 50% of the timeline, reached 75% of the Summer audience;
      // ~80% of Autumn audience re-engaged from Summer; spend cap saved ~EUR 2k (= ~$2.3k at ~1.14, Nov 2021);
      // frequency 4 over 4 weeks vs 6 over 8 weeks in Summer.
      body:
        "The Summer campaign beat its reach forecast by more than 300,000 people and drew over 509,000 engagements. Reactive reach grew 602% once we added placements and content. Instagram did the heavy lifting with Gen Z. The Autumn re-run had 31% less budget and half the time. It still reached 75% of the Summer audience, and about 80% of it came back from Summer. A spend cap through Black Friday CPM inflation saved about $2,300.",
      points: [
        { value: "+602%", label: "Reach on reactive content after extra placements" },
        { value: "75%", label: "Of the Summer audience reached in Autumn, on 31% less budget" },
        { value: "~80%", label: "Of the Autumn audience re-engaged from Summer" },
        { value: "~$2.3k", label: "Saved by capping spend through Black Friday CPM inflation" },
      ],
    },
    // Box 830368523041 p13 (media plan dates); 890064602156 (Autumn re-run, 4 weeks).
    timeline: [
      { when: "Plan", what: "Goals, audience and an eight-week Facebook and Instagram media plan." },
      { when: "Late March", what: "Launch with product assets and our reactive content." },
      { when: "April to May", what: "Weekly optimisation. More placements and content for reactive." },
      { when: "Autumn", what: "A four-week re-run on 31% less budget, with a spend cap." },
    ],
    imageSrc: "/images/work/extra-refreshers/extra-kv-portrait.jpg",
    imagePosition: "center top",
    secondaryImageSrc: "/images/work/extra-refreshers/extra-kv-landscape.jpg",
    // Launch content from the job folders (Box 787298682199, 782626498299), 360p preview.
    reel: {
      aspect: "9/16",
      eyebrow: "In feed",
      title: "Freshen up, flavour up.",
      caption: "Reactive and launch content from the summer push, cut for the feed.",
      clips: [
        { src: "/videos/work/extra-refreshers/extra-glam-date-night.mp4", poster: "/videos/work/extra-refreshers/extra-glam-date-night.jpg", label: "Glam date night" },
        { src: "/videos/work/extra-refreshers/extra-6s-spearmint.mp4", poster: "/videos/work/extra-refreshers/extra-6s-spearmint.jpg", label: "Six seconds, Spearmint" },
      ],
    },
  },
  {
    slug: "kyndryl",
    industry: "Technology & finance",
    alsoIn: ["Professional services"],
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
      "Kyndryl Institute paid social concepts and wireframes",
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
    insight: "Creative has to move as fast as the data, or the data is wasted.",
    results: {
      title: "Seventy million impressions, one model.",
      body:
        "Across the pilot, the media model delivered over 71 million impressions and more than 455,000 clicks. Paid search ran at a 6.7% click-through rate on $86,679 of spend. Paid social drew 39,773 clicks from 771,685 impressions. YouTube and Display carried the scale, with 70.6 million impressions and 382,119 clicks on $119,217.",
      points: [
        { value: "70.6M", label: "YouTube and Display impressions" },
        { value: "382K", label: "YouTube and Display clicks" },
        { value: "33.9K", label: "Paid search clicks" },
        { value: "39.8K", label: "Paid social clicks" },
      ],
    },
    timeline: [
      { when: "October to December", what: "Creative foundations: the AI Assessment film, then sector versions." },
      { when: "December to February", what: "Structured message testing across search and social." },
      { when: "February to March", what: "Activation on YouTube and Display under one media model." },
      { when: "Alongside", what: "Chatbot UX for the site and a full-funnel growth playbook." },
    ],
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
    insight: "Buyers don’t buy AI. They buy what it does in their store or restaurant.",
    results: {
      title: "One story, in every format a buyer meets.",
      body:
        "The films take NCR’s data and AI services out of the abstract and into checkouts, kitchens and cafés. The brochures carry the same story into the sales room, and the AI as a Service web copy carries it online. Three services, explained the same way everywhere.",
    },
    timeline: [
      { when: "Scripts", what: "Scripts and storyboards for each service." },
      { when: "Films", what: "Three education films: Scaling Data and AI, AI as a Service, Data and AI as a Service." },
      { when: "Sales room", what: "Two brochures carrying the same story." },
      { when: "Online", what: "AI as a Service website copy." },
    ],
  },
  {
    slug: "yazoo",
    industry: "Food & drink",
    client: "Yazoo",
    brand: "FrieslandCampina",
    sector: "FMCG · Flavoured milk",
    year: "2019-2024",
    title: "Five years keeping a lunchbox icon in the feed.",
    lead:
      "Always-on TikTok, Meta and web for Yazoo, built on trends and tiny budgets.",
    services: ["Creative", "Media", "Technology"],
    challenge:
      "Yazoo is a lunchbox classic. To stay one, it had to be top of mind for 16 to 24 year olds who live on TikTok, without losing the people who grew up on it. Budgets were small. The content had to win on wit and timing, not spend, and keep shipping every week across TikTok, Meta and the brand site.",
    approach:
      "An always-on social engine. Trend-led TikToks shot fast, from Eurovision to Halloween to cereal hacks. A TikTok plan of about $1,270 a month that boosts only what organic proves, $317 at a time. Meta for wider culture. The WordPress site kept in step. Monthly reports read what worked and fed the next brief. When the brand moved in-house, we handed over every account, asset and the ad account clean.",
    // Box 1492886603984 (March 2024 report: 57.8K followers, 727.2K likes, 194.3K views on a £250 boost at £1.31 CPM; USD at ~1.27), 1555844042237 (FrieslandCampina SOW, June 2024 offboarding; work began 2019 as YAZ1901).
    metrics: [
      { value: "194K", label: "Views from a $317 boost, $1.66 CPM" },
      { value: "727K", label: "TikTok likes, 57.8K followers" },
      { value: "5 years", label: "Always-on social, TikTok, Meta and web" },
    ],
    deliverables: [
      "Always-on TikTok and Meta content system",
      "Trend-led short-form shoot and edit rig",
      "Spark Ads boosting plan on proven organic posts",
      "WordPress site updates and monthly performance reporting",
      "Clean handover of accounts, ad account and asset library",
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
    insight: "Boost only what organic has already proved.",
    // Box: Sep 2023 report 1342960051137 (137.8K likes, 7.1K followers, 1.9M IG / 1.2M FB reach, +260% FB engagement), March 2024 report 1492886603984.
    results: {
      title: "Small budgets, big numbers.",
      body:
        "Trend-led posts went out every week, about 15 a month across three platforms. The ones the audience picked up got a small boost, never a big one. Three boosted TikToks added 137,800 likes and 7,100 new followers in a single month. Instagram reached 1.9 million people and Facebook 1.2 million in one month, and Facebook engagement rose 260% over 90 days. By March the TikTok channel had 57,800 followers and 727,200 likes, and the Intro Dance post reached 194,300 views on a $317 boost. When Yazoo took social in-house, we handed over every account clean.",
      points: [
        { value: "137.8K", label: "Likes from three boosted TikToks in one month" },
        { value: "1.9M", label: "Instagram reach in a single month" },
        { value: "+260%", label: "Facebook engagement over 90 days" },
        { value: "57.8K", label: "TikTok followers" },
      ],
    },
    timeline: [
      { when: "Always on", what: "Trend-led TikToks and Meta posts, every week." },
      { when: "Monthly", what: "Reports read what worked and fed the next brief." },
      { when: "Proven posts", what: "Boosted about $317 at a time, never more." },
      { when: "Handover", what: "Every account, asset and the ad account handed over clean." },
    ],
  },

  // ───────────────── Mini-cases pulled from the bench ─────────────────
  // Lighter entries added from the Box archive so /work reads as a real
  // portfolio, not six tiles. No fabricated numbers; scope and discipline
  // framing only.
  {
    slug: "complyadvantage",
    industry: "Technology & finance",
    client: "ComplyAdvantage",
    sector: "Regtech · Fraud and AML",
    year: "2021",
    title: "The front door for a Goldman-backed fincrime fighter.",
    lead:
      "Website redesign and migration for an AI fraud and AML platform, as Goldman Sachs came on board.",
    challenge:
      "ComplyAdvantage sells AI that spots financial crime. Ontario Teachers’ had just led a $50M Series C, and Goldman Sachs was adding $20M more. The website had to look the part for the banks and fintechs it was winning, beat established players for US buyers, and move to a new build without losing hard-won search rankings.",
    approach:
      "We started with stakeholder interviews and a US competitor analysis. Then annotated wireframes, a homepage built around one clear claim, and design rounds through to sign-off. Content analytics went in with Parse.ly. A dedicated SEO plan protected rankings through the migration. After launch we kept shipping: product pages like ComplyData and motion for product filters.",
    services: ["Strategy", "Creative", "Technology", "SEO"],
    // Client context, not our results: $50M Series C led by Ontario Teachers' (TechCrunch, Jul 2020), $20M extension from Goldman Sachs Asset
    // Management, 20 May 2021 (Yahoo Finance, IBS Intelligence), 3,000+ enterprises in 75 countries (ComplyAdvantage, self-reported).
    // Our work, Box: proposal 814143674371 (24 May 2021), interviews 825780106178 / 825774779442 / 825776112696, SEO plan 878042673159.
    metrics: [
      { value: "$70M", label: "Series C, topped up by Goldman Sachs as our brief landed" },
      { value: "3,000+", label: "Firms in 75 countries on the platform today" },
      { value: "3", label: "Stakeholder interviews before a pixel" },
    ],
    deliverables: [
      "Stakeholder interviews and US competitor analysis",
      "Annotated wireframes and homepage blueprint",
      "Website design through to final sign-off",
      "SEO migration plan to protect rankings",
      "Parse.ly content analytics integration",
      "Post-launch product pages and motion",
    ],
    tools: ["Strategy", "Creative", "Technology", "SEO"],
    featured: false,
    accent: "amber",
    primitive: "spire",
    slideLayout: "split",
    imageSrc: "/images/work/complyadvantage/comply-thumbnail.jpg",
    imagePosition: "center",
    secondaryImageSrc: "/images/work/complyadvantage/comply-homepage.jpg",
    insight: "Compliance teams read every word. The site had to be as precise as the product.",
    results: {
      title: "A front door that matched the momentum.",
      body:
        "The new site launched with a homepage built on one clear claim: the leader in AI-driven fraud and AML risk detection. A dedicated SEO plan protected rankings through the migration, and Parse.ly went in to show what content worked. After launch we kept shipping product pages and motion. Today ComplyAdvantage says it serves more than 3,000 firms in 75 countries.",
      points: [
        { value: "$20M", label: "Goldman Sachs investment, extending the Series C" },
        { value: "75", label: "Countries the platform serves today" },
      ],
    },
    // Our website designs (Box 1019859907903, 1019856240527).
    reel: {
      aspect: "16/9",
      eyebrow: "The site",
      title: "One clear claim, front and centre.",
      caption: "The homepage and insights designs, built to win US buyers and keep compliance teams reading.",
      clips: [
        { src: "/images/work/complyadvantage/comply-homepage.jpg", label: "Homepage" },
        { src: "/images/work/complyadvantage/comply-web2.jpg", label: "Insights" },
      ],
    },
    timeline: [
      { when: "June", what: "Stakeholder interviews and a US competitor analysis." },
      { when: "July", what: "Annotated wireframes and a homepage built on one claim." },
      { when: "August to September", what: "Design rounds through to sign-off." },
      { when: "Migration", what: "An SEO plan to protect rankings, and Parse.ly in." },
      { when: "November", what: "Post-launch: the ComplyData page and product motion." },
    ],
  },
  {
    slug: "this",
    industry: "Food & drink",
    client: "THIS",
    sector: "Plant-based food · Challenger brand",
    year: "2019-2020",
    title: "Launching what is now Europe\u2019s largest independent vegan food company.",
    lead:
      "Film, paid social and search for a plant-based challenger. We outranked the dictionary for “this”.",
    services: ["Strategy", "Creative", "Media", "SEO"],
    challenge:
      "THIS makes plant-based meat that tastes like the real thing. The name is a gift for a brand and a problem for search. “This” is one of the most common words in English, and the dictionary owns the result. A new brand needed reach, a following and a share of search its name alone could never win.",
    approach:
      "Product on camera first. A blind taste test set it against real meat. A first birthday film told year one in a single cut. Then paid social with one job per platform: TikTok to send people to the site, Facebook and Instagram to grow the following, reported every month on cost per follower. Search and content worked the name until THIS outranked the dictionary for the word “this”.",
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
    insight: "The brand’s name was one of the hardest search terms in English. So we set out to own it.",
    results: {
      title: "Reach, followers and the word this.",
      body:
        "Paid social delivered 1.9 million impressions in a single month. Two months of follower campaigns added 3,246 new followers at $1.22 per new potential customer. Search and content kept working the name until THIS outranked the dictionary for the word “this”. The brand went on to become Europe’s largest independent vegan food company.",
      points: [
        { value: "2", label: "Films: a blind taste test and a first birthday" },
        { value: "3", label: "Platforms, one job each: TikTok, Facebook, Instagram" },
      ],
    },
    timeline: [
      { when: "Film", what: "A blind taste test against real meat, then a first birthday film." },
      { when: "Paid social", what: "One job per platform: TikTok, Facebook and Instagram." },
      { when: "Monthly", what: "Reporting on cost per follower." },
      { when: "Search", what: "Worked the name until THIS outranked the dictionary." },
    ],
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
    insight: "Investors decide in seconds. The site had to explain four strategies at a glance.",
    results: {
      title: "A platform that kept pace with the firm.",
      body:
        "The site launched as the firm’s front door, then grew with it. Nine projects shipped across four years: a strategy workshop, imagery direction, a digital elevation programme, SEO and LinkedIn strategy, a podcast identity and a home for every episode. Monthly support kept it secure, fast and found. In 2026 we planned a structured handover, so the team runs the platform without us.",
      points: [
        { value: "4", label: "Strategies on one platform" },
        { value: "Monthly", label: "Analytics insights sent to the team" },
      ],
    },
    timeline: [
      { when: "Launch", what: "Website design and build, every strategy in its own space." },
      { when: "Grow", what: "Strategy workshop, imagery direction and a digital elevation programme." },
      { when: "Reach", what: "SEO and LinkedIn strategy, then a podcast identity and episode pages." },
      { when: "Run", what: "Monthly support: hosting, security, SEO and analytics insights." },
      { when: "Handover", what: "A structured handover, planned for 2026." },
    ],
  },
  {
    slug: "barker-beds",
    industry: "Pet care",
    client: "Barker Beds",
    sector: "DTC pet · Orthopedic dog beds",
    year: "2026",
    title: "Taking a DTC dog bed brand from decline to 74% growth.",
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
    insight: "People who finished the quiz bought like customers, not browsers. So the quiz became the front door for paid media.",
    // Box: Nov 2025 report 2083878380677, Dec 2025 report 2153789245676, Feb 2026 report 2213498247706. Barker's own awards are client-supplied: not claimed.
    results: {
      title: "From decline to growth.",
      body:
        "Before we started, average daily sales had been down 22% to 48% year on year, every month from January to July. From August they turned: up 16%, then up 38% in November and 10% in December. Black Friday weekend brought in $418k, up 58% on the year, with units up 85%, so the growth came from volume, not discounting. New customers made up 68% of November orders. By February, growth was 74% year on year, under budget and on target.",
      points: [
        { value: "$418k", label: "Black Friday weekend revenue, +58% year on year" },
        { value: "+85%", label: "Units over Black Friday weekend" },
        { value: "68%", label: "Of November orders from new customers" },
        { value: "3.43x", label: "Amazon ROAS, up from 2.89x" },
        { value: "1.42%", label: "Conversion rate, against a 1% benchmark" },
        { value: "$134k", label: "Media spend, against a $150k budget" },
      ],
    },
    timeline: [
      { when: "Week 1", what: "Performance audit and a visualised digital buyer journey." },
      { when: "Week 3", what: "Google, Meta and Amazon restructured, with the quiz wired into paid media." },
      { when: "August", what: "Daily sales turn positive, up 16% year on year after seven months of decline." },
      { when: "Black Friday", what: "$418k weekend, up 58%, on volume, not discounting." },
      { when: "February", what: "74% year-on-year growth, under budget and on target." },
    ],
  },
  {
    slug: "harken-sweets",
    industry: "Food & drink",
    client: "Harken Sweets",
    sector: "Vegan confectionery · Walmart",
    year: "2024-2025",
    title: "Making room on Walmart’s shelf for a new candy bar.",
    lead:
      "Retail media for a vegan, low-sugar candy brand in 3,555 Walmart stores and on Amazon.",
    services: ["Strategy", "Media", "Creative"],
    challenge:
      "A new vegan, low-sugar candy bar, up against Grenade, Snickers and the rest of the aisle. Campaigns were stuck at the bottom of the funnel, selling to people who had never heard of the brand. No retargeting. 30% of keyword spend going to low performers. Third-party resellers listing the product. No reviews on the page.",
    approach:
      "Rebuild from brand up. Awareness video for new shoppers, consideration for the undecided, conversion and retargeting to close. Bid on the big brands people already search for. Cut the keyword waste. Take back the listing with an official storefront and a reviews push. Then run the calendar: Halloween, holiday, New Year and Valentine’s, across Walmart and Amazon. Renewed as Harken’s retail growth partner, optimising every day.",
    // Pulled from the Osaka Labs x Harken Sweets Walmart Strategy deck.
    // 72.4% + 30% are real Harken operational numbers. The 150% retargeting
    // lift was previously the hero but had an asterisk (industry projection,
    // not measured on Harken), so bumped it off the hero slot and leading
    // with the real spend-efficiency win instead.
    // Box 1607821103210 (client store list: 3,555 stores), 1574918684581 (audit: 30% waste; the old 72.4% was a starting split, not a result), seasonal work 1664641842932, 1715876785889, 1746549909032, 1762855173492, SOW renewal 1819796101545.
    metrics: [
      { value: "3,555", label: "Walmart stores carrying Harken" },
      { value: "30%", label: "Of keyword spend found wasted in our audit" },
      { value: "4", label: "Seasonal pushes across Walmart and Amazon" },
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
      "Dynamic retargeting and competitor-keyword bidding",
      "Official Harken Walmart storefront and reviews mechanic",
      "Seasonal campaigns: Halloween, holiday, New Year and Valentine’s",
      "We Shrunk The Bar and Tastes Just Like The Real Thing spots",
      "Daily optimisation and weekly reporting across Walmart and Amazon",
    ],
    tools: ["Media", "Retail media", "Creative"],
    featured: true,
    accent: "amber",
    primitive: "wedge",
    slideLayout: "oversize-metric",
    imageSrc: "/images/work/harken-sweets/harken-bars-fan.jpg",
    imagePosition: "center 40%",
    secondaryImageSrc: "/images/work/harken-sweets/harken-valentines.jpg",
    // Spots (Box 1857890750208, 1891549684068, 1664649222039) and Walmart storefront loops (Box 1599518850371, 1599521142355, 1599523113051), 360p preview.
    reel: {
      aspect: "16/9",
      eyebrow: "In market",
      title: "Small bar, big shelf.",
      caption: "Spots and Walmart storefront loops, from We Shrunk The Bar to the checkout banner.",
      clips: [
        { src: "/videos/work/harken-sweets/harken-shrunk.mp4", poster: "/videos/work/harken-sweets/harken-shrunk.jpg", label: "We Shrunk The Bar" },
        { src: "/videos/work/harken-sweets/harken-store-caramel.mp4", poster: "/videos/work/harken-sweets/harken-store-caramel.jpg", label: "Storefront: caramel" },
        { src: "/videos/work/harken-sweets/harken-tastes.mp4", poster: "/videos/work/harken-sweets/harken-tastes.jpg", label: "Tastes just like the real thing" },
        { src: "/videos/work/harken-sweets/harken-store-chocolate.mp4", poster: "/videos/work/harken-sweets/harken-store-chocolate.jpg", label: "Storefront: chocolate" },
        { src: "/videos/work/harken-sweets/harken-walmart-halloween.mp4", poster: "/videos/work/harken-sweets/harken-walmart-halloween.jpg", label: "Walmart Halloween" },
        { src: "/videos/work/harken-sweets/harken-store-checkout.mp4", poster: "/videos/work/harken-sweets/harken-store-checkout.jpg", label: "Now available at checkout" },
      ],
    },
    insight: "A shelf is won before the shopper reaches the aisle.",
    results: {
      title: "From audit to retail growth partner.",
      body:
        "Our audit found 30% of keyword spend going to low performers and no retargeting at all. We rebuilt the account around the full funnel, took back the listing with an official storefront, and ran Halloween, holiday, New Year and Valentine’s pushes across Walmart and Amazon. The work earned a renewal as Harken’s retail growth partner, optimising every day across both retailers.",
      points: [
        { value: "2", label: "Retailers run as one system: Walmart and Amazon" },
        { value: "Daily", label: "Optimisation under the renewed partnership" },
      ],
    },
    timeline: [
      { when: "Audit", what: "30% of keyword spend found going to low performers." },
      { when: "Rebuild", what: "Full-funnel campaigns with retargeting and competitor bidding." },
      { when: "Storefront", what: "An official Harken storefront and a reviews push on Walmart." },
      { when: "Seasons", what: "Halloween, holiday, New Year and Valentine’s across Walmart and Amazon." },
      { when: "Renewal", what: "Retained as retail growth partner, optimising daily." },
    ],
  },
  {
    slug: "motive-partners",
    industry: "Technology & finance",
    client: "Motive Partners",
    sector: "Private equity · Financial technology",
    year: "2019-2022",
    title: "One partnership behind a fintech investor’s whole story.",
    lead:
      "Three years as Motive Partners’ creative and digital team, from research to recruitment.",
    challenge:
      "Motive Partners invests in and builds financial technology companies. Its thinking lived in decks and long reports. Its website no longer matched the business it had become. It did not want a roster of agencies. It wanted one team that could carry the whole story, from research to film to the front door.",
    approach:
      "It ran as one partnership, not a string of jobs. We designed the Motive Labs research reports on banking, payments and insurance. We made the Motive Create intro film and the AGM video. We rebuilt the website in a five-phase, 16-week programme from moodboard to migration, with SEO across every page and an SEM plan. Careers and a newsletter followed. For portfolio company Tegra118 we launched Google Search and SEO, and clicks came in at $1.36 against a $3.55 financial services benchmark. One team, one voice, every touchpoint.",
    services: ["Strategy", "Creative", "Technology", "SEO"],
    // Box: website SOW 904797935277 (5 phases, 16 weeks); report layouts 711398330340, 711397744498; Motive Create film 861272687305; careers SOW 958379182665; 2019 (711400934381) to Nov 2022 (1072716044190). Dashboards unconfirmed: not counted.
    metrics: [
      // Box 784604527211 slide 2 (Marketing Overview_Oolys_Tegra118, ours): CPC $1.36 vs $3.55 benchmark, 804k impressions, 16k+ unique visitors.
      { value: "62%", label: "Below the financial services cost per click, Tegra118 search launch" },
      { value: "6", label: "Workstreams run by one team" },
      { value: "3+ years", label: "One partnership, research to recruitment" },
    ],
    deliverables: [
      "Motive Labs research report design: banking, payments and insurance",
      "Motive Create intro film and AGM video",
      "Website design, build and migration on a modern stack",
      "Keyword analysis, on-page SEO and SEM strategy",
      "Careers site and newsletter",
      "Google Search and SEO launch for portfolio company Tegra118",
    ],
    tools: ["Strategy", "Creative", "Technology", "SEO"],
    featured: false,
    accent: "slate",
    primitive: "contour",
    slideLayout: "split",
    imageSrc: "/images/work/motive-partners/motive-card-personal-data.jpg",
    imagePosition: "center",
    secondaryImageSrc: "/images/work/motive-partners/motive-gallery-challenger-banks.jpg",
    insight: "One team that knows the whole business beats a roster that knows one brief.",
    results: {
      title: "Six workstreams, one partner.",
      body:
        "Over more than three years we carried Motive’s story across every surface: research reports on banking, payments and insurance, the Motive Create film and the AGM video, a rebuilt website with SEO across every page, careers and a newsletter. Each piece built on the last, because the same team made all of it.",
      points: [
        { value: "3", label: "Research reports: banking, payments, insurance" },
        { value: "2", label: "Films: Motive Create and the AGM" },
        { value: "5", label: "Phases in the website rebuild" },
        { value: "16k+", label: "Unique visitors from search for Tegra118" },
      ],
    },
    // Motive Labs report layouts (Box 711397744498, 711398330340).
    reel: {
      aspect: "1/1",
      eyebrow: "Research",
      title: "Thinking, made readable.",
      caption: "Motive Labs reports on challenger banks, fintech funding and cyber insurance, designed to carry the firm’s point of view.",
      clips: [
        { src: "/images/work/motive-partners/motive-gallery-cyber-insurance.jpg", label: "Cyber and insurance" },
        { src: "/images/work/motive-partners/motive-gallery-fintech-funding.jpg", label: "Fintech funding, in data" },
      ],
    },
    timeline: [
      { when: "Research", what: "Motive Labs reports on banking, payments and insurance." },
      { when: "Film", what: "The Motive Create intro and the AGM video." },
      { when: "Website", what: "Five phases in 16 weeks, moodboard to migration, SEO on every page." },
      { when: "People", what: "A careers site and a newsletter." },
      { when: "Portfolio", what: "Search and SEO launch for Tegra118, 62% under the category cost per click." },
    ],
  },
  {
    slug: "prosapient",
    industry: "Technology & finance",
    alsoIn: ["Professional services"],
    client: "proSapient",
    sector: "Expert networks · Private markets",
    year: "2026",
    title: "An AI vision film for private markets, kickoff to final in 16 days.",
    lead:
      "An animated vision film that turns an AI roadmap into a story private equity buys.",
    challenge:
      "proSapient is a tech-led expert network for private equity. It had a bold product vision: AI that captures expert knowledge at scale and surfaces deals early. It needed that future told to senior investors, live on stage at a technology showcase, in under two minutes. Concept, not UI. AI-powered, but clearly human in the loop.",
    approach:
      "We wrote it like an editorial, not an ad. Five acts in 90 seconds: the problem, the dataset, early signal detection, queryable intelligence, instant access to experts. Premium, minimal, modern AI rather than sci-fi. Script, storyboard and two edits ran on fixed daily milestones with live review calls, a professional voiceover and delivery in every ratio. Kickoff to final film took 16 days.",
    services: ["Strategy", "Creative"],
    // Box: SOW 2124516387845 (kickoff 4 Feb, final 20 Feb 2026, review calls 9, 12, 17, 19 Feb); script 2130446569896 (90s, five acts). proSapient's own revenue and client figures are theirs: never shown.
    metrics: [
      { value: "16 days", label: "Kickoff to final film" },
      { value: "90s", label: "Vision film, five acts" },
      { value: "4", label: "Review calls, script to final" },
    ],
    deliverables: [
      "Script refinement into a five-act, 90-second narrative",
      "Storyboard and visual direction: premium, minimal, modern AI",
      "Animated vision film with professional voiceover",
      "Final film in all ratios, with and without captions",
    ],
    tools: ["Strategy", "Creative"],
    featured: false,
    accent: "violet",
    primitive: "orb",
    slideLayout: "split",
    imageSrc: "/images/work/prosapient/prosapient-framestill.jpg",
    imagePosition: "center",
    // Cuts from our film (Box 2142060714282), 360p preview.
    reel: {
      aspect: "16/9",
      eyebrow: "The film",
      title: "Five acts in ninety seconds.",
      caption: "Cuts from the vision film, from the problem to instant access to experts.",
      clips: [
        { src: "/videos/work/prosapient/prosapient-the-problem.mp4", poster: "/videos/work/prosapient/prosapient-the-problem.jpg", label: "The problem" },
        { src: "/videos/work/prosapient/prosapient-signal.mp4", poster: "/videos/work/prosapient/prosapient-signal.jpg", label: "Early signal" },
        { src: "/videos/work/prosapient/prosapient-intelligence.mp4", poster: "/videos/work/prosapient/prosapient-intelligence.jpg", label: "Queryable intelligence" },
        { src: "/videos/work/prosapient/prosapient-experts.mp4", poster: "/videos/work/prosapient/prosapient-experts.jpg", label: "Instant access to experts" },
      ],
    },
    insight: "Tell the future like an editorial, not an ad. Concept over UI. Human in the loop.",
    results: {
      title: "On stage in 16 days.",
      body:
        "The film went from kickoff to final in 16 days, on fixed daily milestones and four live review calls, with a professional voiceover and delivery in every ratio. It was built for one moment: proSapient’s vision, told to senior private equity investors live on stage at a technology showcase.",
      points: [
        { value: "5", label: "Acts: problem, dataset, signal, intelligence, experts" },
        { value: "Every", label: "Ratio delivered, with and without captions" },
      ],
    },
    timeline: [
      { when: "4 February", what: "Kickoff and script refinement." },
      { when: "Four calls", what: "Live reviews from script to storyboard to two edits." },
      { when: "Voiceover", what: "Professional voiceover recorded and cut in." },
      { when: "20 February", what: "Final film in every ratio, with and without captions." },
    ],
  },
  {
    slug: "fielden",
    industry: "Food & drink",
    client: "Fielden",
    sector: "Spirits · Whisky launch",
    year: "2024-2025",
    title: "Launching a new whisky to 5,610 sign-ups in a month.",
    lead:
      "Paid media launch for a regenerative-farming whisky brand with a tiny starting database.",
    challenge:
      "A new whisky with a new name, new design and one hero product. A small customer database. Limited sales through digital. The brief had three jobs: build awareness, grow a direct community, and drive online purchase toward ambitious first-year targets.",
    approach:
      "A year-long paid media launch across Meta, Google and Amazon, run from a live dashboard. Awareness and lead gen launched together in May. Two audiences tested side by side: Urban Trendsetters and Whisky Connoisseurs. Every month we tested the story, from How We Farm films to Regenerative Farming carousels, and fed weekly insight back into the creative. Bold statics with a clear offer beat video for sign-ups.",
    services: ["Strategy", "Media", "Customer intelligence"],
    // Box: SOW 1452161884360; 5,610 leads at £0.81 CPL (= $1.02 at ~1.26) 1631856923033; 1.4M impressions in 11 days 1550180379802.
    // Box: Lead Gen Forecast 1448990716587 (May forecast 195 leads conservative, 1,000 stretch; Food & Drink benchmark CPL $12.91); 5,610 leads at GBP 0.81 (= $1.02 at ~1.26) 1631856923033; 1.4M impressions in 11 days 1550180379802.
    metrics: [
      { value: "5,610", label: "Leads from the launch lead gen campaign" },
      { value: "28x", label: "The conservative lead forecast" },
      { value: "$1.02", label: "Cost per lead, 92% below the category benchmark" },
    ],
    deliverables: [
      "Paid media strategy, channel plan and KPI forecast",
      "Meta, Google and Amazon campaign build and management",
      "Real-time performance dashboard",
      "Monthly creative and audience testing with weekly insight emails",
      "Lead gen system for the brand’s direct community",
    ],
    tools: ["Strategy", "Media"],
    featured: false,
    accent: "amber",
    primitive: "contour",
    slideLayout: "split",
    imageSrc: "/images/work/fielden/fielden-hero.jpg",
    imagePosition: "40% center",
    secondaryImageSrc: "/images/work/fielden/fielden-ad-movement.jpg",
    insight: "Bold statics with a clear offer beat video for sign-ups.",
    results: {
      title: "Twenty-eight times the forecast.",
      body:
        "The plan forecast 195 sign-ups in the launch month on a conservative read, and 1,000 at a stretch. The campaign delivered 5,610, at $1.02 a lead against a category benchmark of $12.91. In the first 11 days it served 1.4 million impressions at a $0.98 CPM, half the $1.89 forecast. Over the summer, How We Farm films drove link click-through above 3%, and Regenerative Farming carousels passed a million impressions.",
      points: [
        { value: "5.6x", label: "The stretch forecast" },
        { value: "1.4M", label: "Impressions in the first 11 days" },
        { value: "$0.98", label: "CPM in launch week, against a $1.89 forecast" },
        { value: "3.25%", label: "Link click-through on How We Farm films" },
      ],
    },
    // Our launch lead gen test, Movement vs Revolution (Box folder 279926619697).
    reel: {
      aspect: "4/5",
      eyebrow: "The test",
      title: "Movement or Revolution?",
      caption: "The launch lead gen test: two messages, three cuts each, run side by side to find what made people sign up.",
      clips: [
        { src: "/images/work/fielden/fielden-movement-1a.jpg", label: "Movement, photo" },
        { src: "/images/work/fielden/fielden-movement-1b.jpg", label: "Movement, close-up" },
        { src: "/images/work/fielden/fielden-movement-2.jpg", label: "Movement, bold static" },
        { src: "/images/work/fielden/fielden-revolution-1a.jpg", label: "Revolution, photo" },
        { src: "/images/work/fielden/fielden-revolution-1b.jpg", label: "Revolution, close-up" },
        { src: "/images/work/fielden/fielden-revolution-2.jpg", label: "Revolution, bold static" },
      ],
    },
    timeline: [
      { when: "April", what: "Strategy, channel plan and KPI forecast." },
      { when: "May", what: "Awareness and lead gen launch together. 5,610 sign-ups." },
      { when: "July", what: "How We Farm films tested for traffic." },
      { when: "August", what: "Regenerative Farming carousels pass a million impressions." },
    ],
  },
  {
    slug: "shandy-shack",
    industry: "Food & drink",
    client: "Shandy Shack",
    sector: "Mid-strength beer · Challenger brand",
    year: "2020-2023",
    title: "Retail media for a challenger beer, before SHS bought it.",
    lead:
      "Digital activation concepts and retail media for the mid-strength beer SHS Drinks went on to buy.",
    challenge:
      "A young mid-strength beer brand up against the big lagers. It needed a look that stood out on shelf, a voice for social, and a way to win the moment people actually shop. Sainsbury’s search did not even show the brand for the word shandy.",
    approach:
      "As part of an innovation project, we developed digital activation concepts for the brand: identity, labels and packaging built to work on screen as hard as on shelf. We trained the team on TikTok. Then we used the brand as a test bed for Sainsbury’s retail media through Nectar360, running search, cross-sell, below-grid and checkout placements side by side. We fixed the search gap so Shandy Shack showed for shandy, found which flavours converted, and wrote the playbook on where retail media pays.",
    services: ["Creative", "Media", "Customer intelligence"],
    // Acquisition by SHS Drinks announced 5 Dec 2024, terms undisclosed (just-drinks.com, foodmanufacture.co.uk, thegrocer.co.uk). We don't claim we caused it. Box 1351604814425: 819,763 impressions, record daily sales via Check Out Before You Go. Identity work 2020 was exploration (Box 711753376908).
    metrics: [
      { value: "Acquired", label: "By SHS Drinks, owner of WKD and Shloer" },
      { value: "820k", label: "Sainsbury’s retail media impressions in two months" },
      { value: "Record", label: "Daily sales via the Nectar360 checkout placement" },
    ],
    deliverables: [
      "Digital activation concepts as part of an innovation project",
      "Identity, label and packaging concepts",
      "TikTok best-practice training for the team",
      "Sainsbury’s retail media test across six placements",
      "Search-term fix so the brand ranked for shandy",
      "Retail media playbook: where it pays, where it does not",
    ],
    tools: ["Creative", "Media"],
    featured: false,
    accent: "amber",
    primitive: "wedge",
    slideLayout: "split",
    imageSrc: "/images/work/shandy-shack/shandy-label.jpg",
    imagePosition: "center",
    secondaryImageSrc: "/images/work/shandy-shack/shandy-shirt.jpg",
    insight: "The checkout is where people actually decide. So that is where the brand had to be.",
    results: {
      title: "A retail media playbook, written on a challenger.",
      body:
        "Over two months on Sainsbury’s Nectar360, $1,124 of spend bought 819,763 impressions, 364 clicks and 247 sales, at $3.31 a sale. The Check Out Before You Go placement drove record daily sales for the brand. We fixed search so Shandy Shack finally showed for shandy, and found which flavours converted. About a year later, SHS Drinks, the owner of WKD and Shloer, bought the brand.",
      points: [
        { value: "247", label: "Sales from $1,124 of spend" },
        { value: "$3.31", label: "Cost per sale" },
        { value: "364", label: "Clicks from 819,763 impressions" },
        { value: "6", label: "Retail media placements tested side by side" },
      ],
    },
    // Pages from our design concepts deck (Box 711741868026).
    reel: {
      aspect: "16/9",
      eyebrow: "Concepts",
      title: "Built to work on screen and on shelf.",
      caption: "Digital activation concepts from the innovation project: cans, bottle, taps and merch, designed as one system.",
      clips: [
        { src: "/images/work/shandy-shack/shandy-concept-p5.jpg", label: "IPA-Lemonade can" },
        { src: "/images/work/shandy-shack/shandy-concept-p6.jpg", label: "The range" },
        { src: "/images/work/shandy-shack/shandy-concept-p7.jpg", label: "Bottle" },
        { src: "/images/work/shandy-shack/shandy-concept-p9.jpg", label: "On tap" },
        { src: "/images/work/shandy-shack/shandy-concept-p10.jpg", label: "Merch" },
        { src: "/images/work/shandy-shack/shandy-concept-p13.jpg", label: "Merch colourways" },
      ],
    },
    timeline: [
      { when: "Innovation project", what: "Digital activation concepts: identity, labels and packaging." },
      { when: "Training", what: "TikTok best practice for the team." },
      { when: "Two months", what: "Nectar360 test across six placements at Sainsbury’s." },
      { when: "Playbook", what: "Search fixed, winning flavours found, and where retail media pays." },
    ],
  },

]

/** Is a case in a filter group, as its main industry or a secondary one? */
export const inIndustry = (c: CaseStudy, i: Industry) => c.industry === i || (c.alsoIn?.includes(i) ?? false)

export const CASES: CaseStudy[] = ALL_CASES.filter((c) => c.enabled !== false)
export const CASES_BY_SLUG = new Map(CASES.map((c) => [c.slug, c]))
// Homepage order. Cases not yet in the list are skipped.
const FEATURED_ORDER = ["yamaha", "pedigree", "harken-sweets", "accenture"]

/** Cases shown full width at the top of /work, ahead of the grid, each led by a recognisable face. */
export type WorkSpotlight = {
  slug: string
  image: string
  imagePosition: string
  alt: string
  validator: string
  /** Optional line under the client name, when the case title would repeat the hero number. */
  headline?: string
  /** Optional override for the card's numbers. The first one is shown large. Defaults to the case metrics. */
  metrics?: { value: string; label: string }[]
}
export const WORK_SPOTLIGHTS: WorkSpotlight[] = [
  {
    slug: "moments-of-space",
    image: "/images/work/moments-of-space/mos-gwyneth-shoot.jpg",
    imagePosition: "center 28%",
    alt: "Gwyneth Paltrow on the Moments of Space launch shoot",
    validator: "Co-owned by Gwyneth Paltrow",
  },
  {
    // Image from the Declaration homepage we built (wp-content banner_shot.png), set on the brand navy.
    slug: "declaration-partners",
    image: "/images/work/declaration-partners/declaration-rubenstein.jpg",
    imagePosition: "right center",
    alt: "David M. Rubenstein, anchor investor of Declaration Partners",
    validator: "Anchored by David M. Rubenstein",
    // $1.9B AUM as of 30 Jun 2026: declarationpartners.com homepage.
    metrics: [
      { value: "4+ years", label: "As the firm’s digital partner, from first site to handover" },
      { value: "$1.9B", label: "Assets under management at the firm" },
      { value: "14", label: "Podcast episodes launched" },
    ],
  },
  {
    slug: "yamaha",
    image: "/images/work/yamaha/yamaha-saxophone.jpg",
    imagePosition: "center",
    alt: "Yamaha saxophone",
    validator: "Global social for Yamaha Music, 16 markets",
    headline: "Always on for Yamaha Music, from launch campaigns to the online school.",
    metrics: [
      { value: "96.2M", label: "Impressions in one campaign month, across 18 markets" },
      { value: "64.2M", label: "People reached that month" },
      { value: "11.4M", label: "YouTube views at a quarter of a cent each" },
    ],
  },
  {
    slug: "dreamies",
    image: "/images/work/dreamies/dreamies-shoot-window-lick.jpg",
    imagePosition: "center 45%",
    alt: "A ginger cat licking the window behind a pack of Dreamies",
    validator: "For Mars Petcare",
    headline: "A future-proof Amazon store, built on our own photography.",
  },
]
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

/**
 * The metric to show on a case card. Skips a metric whose number is already
 * in the title, so the card adds a second proof point instead of repeating it.
 */
export function cardMetric(c: CaseStudy): CaseStudy["metrics"][number] {
  const title = c.title.replace(/,/g, "")
  const repeated = (value: string) => {
    const num = value.replace(/,/g, "").match(/\d+(\.\d+)?/)?.[0]
    if (!num) return false
    return title.includes(num) || title.includes(String(Math.trunc(Number(num))))
  }
  return c.metrics.find((m) => !repeated(m.value)) ?? c.metrics[0]
}
