import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { PanelLabel } from "@/components/ui/panel"
import { PosterTile } from "@/components/ui/poster-tile"
import { CASES } from "@/lib/cases"

/**
 * /work — case archive.
 *
 * Refined to match the systems-aesthetic brand direction: panel-framed
 * tiles with mono title bars (case/XX · slug) and footer bars
 * (sector · year), sharp edges, flat colour. Bolder typography on the
 * hero to carry the brand voice.
 */

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/work`

export const metadata: Metadata = {
  title: "Work. Case studies from 2pt.",
  description:
    "Selected engagements from Two Point Technologies: strategy, creative, media, brand, customer intelligence and technology for enterprise marketing departments.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Work. Case studies from 2pt.",
    description:
      "Selected 2pt engagements across marketing strategy, creative, media and production AI.",
    images: ["/opengraph-image"],
  },
}

export default function WorkIndexPage() {
  const featured = CASES.filter((c) => c.featured)
  const rest = CASES.filter((c) => !c.featured)

  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* System header strip */}
          <div className="flex items-center justify-between mb-16 md:mb-20 border-b border-[var(--2pt-black)]/12 pb-4">
            <div className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              <span className="text-[var(--2pt-black)]/35">file</span>
              <span>/ work /</span>
              <span className="text-[var(--2pt-black)]/85">{CASES.length.toString().padStart(2, "0")} items</span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
              Grid view
            </span>
          </div>

          {/* Bold hero */}
          <header className="mb-20 md:mb-28 max-w-[1300px]">
            <h1
              className="font-semibold tracking-[-0.045em] leading-[0.9] text-[var(--2pt-black)] [text-wrap:balance]"
              style={{ fontSize: "clamp(56px, 11vw, 180px)" }}
            >
              <span className="block">The work</span>
              <span className="block text-[var(--2pt-green)]">the brands own.</span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[700px]">
              Selected engagements from the studio. Strategy, creative, media
              and the software that runs underneath. Every system ships to
              the client at the end.
            </p>
          </header>

          {/* Featured grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {featured.map((c, i) => (
              <CasePanel key={c.slug} case={c} n={i + 1} />
            ))}
          </div>

          {/* Archive band */}
          {rest.length > 0 ? (
            <>
              <div className="mt-24 mb-8 flex items-center gap-4">
                <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
                  Archive · {rest.length.toString().padStart(2, "0")}
                </span>
                <span className="flex-1 h-px bg-[var(--2pt-black)]/15" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {rest.map((c, i) => (
                  <CasePanel key={c.slug} case={c} n={featured.length + i + 1} small />
                ))}
              </div>
            </>
          ) : null}

          {/* CTA band */}
          <section className="mt-28 md:mt-36 border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
              <div className="md:col-span-8">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-5">
                  A brief in mind?
                </p>
                <h2
                  className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
                  style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}
                >
                  Bring the problem.
                  <br />
                  <span className="text-[var(--2pt-black)]/55">
                    We&rsquo;ll bring the system.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">
                  Book a call
                </ContactCTA>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
              <Link href="/services" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                → Services
              </Link>
              <Link href="/studio" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                → Studio
              </Link>
              <Link href="/insights" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                → Insights
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

function CasePanel({
  case: c,
  n,
  small = false,
}: {
  case: (typeof CASES)[number]
  n: number
  small?: boolean
}) {
  const index = n.toString().padStart(2, "0")
  const heroMetric = c.metrics[0]
  const aspect = small ? "5/4" : "4/5"
  return (
    <Link
      href={`/work/${c.slug}`}
      aria-label={`Open the ${c.client} case study`}
      className="group block bg-[var(--2pt-white)] border border-[var(--2pt-black)]/12 hover:border-[var(--2pt-green)] transition-colors duration-500"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between gap-3 px-4 h-8 border-b border-[var(--2pt-black)]/10 bg-[var(--2pt-offwhite)]/60">
        <PanelLabel>
          <span className="text-[var(--2pt-black)]/35">case/</span>
          <span className="text-[var(--2pt-black)]/80">{index}</span>
          <span className="text-[var(--2pt-black)]/35"> · </span>
          <span className="text-[var(--2pt-black)]/80">{c.slug}</span>
        </PanelLabel>
        <PanelLabel className="text-[var(--2pt-black)]/35 group-hover:text-[var(--2pt-green)] transition-colors duration-500">
          {c.year}
        </PanelLabel>
      </div>

      {/* Image area */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: aspect }}>
        {c.imageSrc ? (
          <Image
            src={c.imageSrc}
            alt={c.client}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={92}
            className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.04]"
            style={{ objectPosition: c.imagePosition ?? "center" }}
          />
        ) : (
          <PosterTile
            accent={c.accent}
            primitive={c.primitive}
            aspect={aspect}
            index={index}
          />
        )}
      </div>

      {/* Body */}
      <div className="p-5 md:p-6 border-t border-[var(--2pt-black)]/10">
        <h3
          className={`${
            small ? "text-[22px] md:text-[26px]" : "text-[24px] md:text-[32px]"
          } font-medium tracking-[-0.025em] leading-[1.05] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500 [text-wrap:balance]`}
        >
          {c.client}
        </h3>
        <p className="mt-2 text-[14px] md:text-[15px] leading-[1.4] text-[var(--2pt-black)]/65 [text-wrap:balance]">
          {c.title}
        </p>

        {heroMetric ? (
          <div className="mt-5 pt-4 border-t border-[var(--2pt-black)]/10 flex items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="text-[26px] md:text-[32px] font-semibold tabular-nums tracking-[-0.025em] text-[var(--2pt-green)]">
                {heroMetric.value}
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/55 max-w-[200px] leading-[1.35]">
                {heroMetric.label}
              </span>
            </div>
            <span
              aria-hidden
              className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/35 group-hover:text-[var(--2pt-black)] transition-colors duration-500"
            >
              Open →
            </span>
          </div>
        ) : (
          <div className="mt-5 pt-4 border-t border-[var(--2pt-black)]/10 flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/55">
              {c.sector}
            </span>
            <span
              aria-hidden
              className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/35 group-hover:text-[var(--2pt-black)] transition-colors duration-500"
            >
              Open →
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
