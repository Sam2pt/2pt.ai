import Link from "next/link"
import { TONES, type ToneName } from "@/lib/palette"

/**
 * Services — the plain menu.
 *
 * Previously tried to be clever: magazine rows with image clusters and
 * tagline headlines. The client reaction was blunt — "looks terrible,
 * just give me a clear list." Fair.
 *
 * So this is the boring-done-well version. Six disciplines down the
 * page, each with the capabilities underneath in plain English. No
 * images, no clever framing, no clusters. Buyers can skim it, know
 * what they can hire 2pt for, and move on.
 */

type Service = {
  index: string
  name: string
  lead: string
  capabilities: string[]
  href: string
  tone: ToneName
}

const SERVICES: Service[] = [
  {
    index: "01",
    name: "Strategy",
    lead: "The plan to take a product from zero to 100.",
    capabilities: [
      "Go-to-market strategy",
      "Product definition and positioning",
      "Brand and audience strategy",
      "Growth and operating-model design",
      "Measurement framework",
    ],
    href: "/services/strategy",
    tone: "navyOrange",
  },
  {
    index: "02",
    name: "Creative",
    lead: "Campaigns, content and the systems to ship them at pace.",
    capabilities: [
      "Campaign concept and creative platform",
      "Content and editorial systems",
      "Generative variant pipelines",
      "Pre-flight creative scoring",
      "Production design and art direction",
    ],
    href: "/services/creative",
    tone: "aubergineLime",
  },
  {
    index: "03",
    name: "Media & Performance",
    lead: "Retail, paid, and AI search. Planned and bid together.",
    capabilities: [
      "Retail media (Amazon, Walmart, Instacart)",
      "Paid search, paid social, programmatic",
      "GEO and answer-engine optimisation",
      "Always-on bidding systems",
      "Incrementality and attribution",
    ],
    href: "/services/media",
    tone: "cobaltPink",
  },
  {
    index: "04",
    name: "Brand",
    lead: "Voice, compliance and localisation at volume.",
    capabilities: [
      "Brand platform and voice",
      "Claims, legal and regulatory review",
      "Market-by-market localisation",
      "Brand monitoring and GEO",
      "Visual identity systems",
    ],
    href: "/services/brand",
    tone: "oxbloodLilac",
  },
  {
    index: "05",
    name: "Customer intelligence",
    lead: "The customer view the leadership team actually uses.",
    capabilities: [
      "Cohort growth and retention scoring",
      "Portfolio and shared-brand learning",
      "Segmentation inside the CDP",
      "Lifetime value and retention plays",
      "Executive dashboards",
    ],
    href: "/services/customer-intelligence",
    tone: "forestMint",
  },
  {
    index: "06",
    name: "Technology",
    lead: "The integrations and agents that make the rest real.",
    capabilities: [
      "Platform integration across the stack",
      "Custom internal tooling",
      "Agent systems for marketing",
      "Production AI, handed over",
      "Anthropic Claude Partner Network",
    ],
    href: "/services/technology",
    tone: "tealPeach",
  },
]

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-24 md:py-36"
    >
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-16">
        {/* Header — flat, no clever subhead */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-5 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              Services
            </p>
            <h2
              className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
              style={{ fontSize: "clamp(36px, 5.2vw, 84px)" }}
            >
              What we do.
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1 whitespace-nowrap self-start md:self-auto"
          >
            Full service pages
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </header>

        {/* Six disciplines, each as a single clean row */}
        <div className="border-t border-[var(--2pt-black)]/10">
          {SERVICES.map((s) => (
            <Link
              key={s.index}
              href={s.href}
              className="group grid grid-cols-12 gap-x-4 gap-y-6 md:gap-10 items-start py-8 md:py-12 border-b border-[var(--2pt-black)]/10 hover:bg-[var(--2pt-black)]/[0.015] transition-colors duration-500"
            >
              {/* Index */}
              <div className="col-span-2 md:col-span-1">
                <span
                  className="inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 mt-0.5 text-[11px] md:text-[12px] font-mono tabular-nums tracking-[0.1em] transition-transform duration-500 group-hover:-rotate-6"
                  style={{ backgroundColor: TONES[s.tone].bg, color: TONES[s.tone].ink }}
                >
                  {s.index}
                </span>
              </div>

              {/* Name + lead */}
              <div className="col-span-10 md:col-span-6 lg:col-span-5">
                <h3
                  className="font-medium tracking-[-0.02em] leading-[1.0] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500"
                  style={{ fontSize: "clamp(28px, 3.4vw, 48px)" }}
                >
                  {s.name}
                </h3>
                <p className="mt-3 text-[15px] md:text-[17px] leading-[1.45] text-[var(--2pt-black)]/70 max-w-[440px]">
                  {s.lead}
                </p>
              </div>

              {/* Capabilities list */}
              <ul className="col-span-12 md:col-span-5 lg:col-span-6 grid grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                {s.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex gap-3 text-[14px] md:text-[15px] leading-[1.5] text-[var(--2pt-black)]/70"
                  >
                    <span className="mt-[0.65em] h-px w-3 bg-[var(--2pt-black)]/25 shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
