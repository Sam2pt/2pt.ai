import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { PosterTile } from "@/components/ui/poster-tile"
import { ContactCTA } from "@/components/ui/contact-cta"
import { CASES } from "@/lib/cases"

/**
 * /work — case-study index as an editorial grid.
 *
 * Reads as a working portfolio: oversized tiles, each case with its own
 * accent and a bold atmospheric composition. Every tile links through to
 * /work/[slug] for the long-form case page.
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
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-32 md:pt-44 pb-32 md:pb-48">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
              <span className="text-[var(--2pt-black)]/30 mr-2">Work</span>
              Selected engagements · {CASES.length.toString().padStart(2, "0")}
            </span>
          </div>

          {/* Title */}
          <header className="max-w-[1100px] mb-20 md:mb-28">
            <h1 className="text-[52px] md:text-[96px] font-medium tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)] [text-wrap:balance]">
              <span className="block">Work that ships.</span>
              <span className="block text-[var(--2pt-black)]/55">
                Systems, campaigns,
              </span>
              <span className="block">
                and the odd{" "}
                <span className="text-[var(--2pt-green)]">brand revival.</span>
              </span>
            </h1>
          </header>

          {/* Featured grid — 2 per row at desktop, oversized */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 mb-20 md:mb-28">
            {featured.map((c, i) => (
              <CaseGridItem
                key={c.slug}
                case={c}
                index={(i + 1).toString().padStart(2, "0")}
                size="large"
              />
            ))}
          </div>

          {/* Divider */}
          {rest.length > 0 ? (
            <>
              <div className="border-t border-[var(--2pt-black)]/10 pt-12 mb-12">
                <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
                  Also in the archive
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-20 md:mb-28">
                {rest.map((c, i) => (
                  <CaseGridItem
                    key={c.slug}
                    case={c}
                    index={(featured.length + i + 1).toString().padStart(2, "0")}
                    size="small"
                  />
                ))}
              </div>
            </>
          ) : null}

          {/* CTA strip */}
          <section className="mt-16 md:mt-24 border-t border-[var(--2pt-black)]/10 pt-16 md:pt-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  A brief in mind?
                </p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)]">
                  <span className="block">Bring the problem.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    We&rsquo;ll bring the system.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-5 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Book a call</ContactCTA>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
              <Link
                href="/services"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Services
              </Link>
              <Link
                href="/studio"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Studio
              </Link>
              <Link
                href="/insights"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Insights
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

function CaseGridItem({
  case: c,
  index,
  size,
}: {
  case: (typeof CASES)[number]
  index: string
  size: "large" | "small"
}) {
  const aspect = size === "large" ? "5/4" : "4/5"
  return (
    <Link
      href={`/work/${c.slug}`}
      className="group block"
      aria-label={`Open the ${c.client} case study`}
    >
      <PosterTile
        accent={c.accent}
        primitive={c.primitive}
        aspect={aspect}
        index={index}
        imageSrc={c.imageSrc}
        imageAlt={c.client}
        className="transition-transform duration-[900ms] group-hover:scale-[1.01]"
      />
      <div
        className={`mt-${size === "large" ? "6" : "5"} grid grid-cols-12 gap-4 items-baseline`}
      >
        <div className={size === "large" ? "col-span-8" : "col-span-9"}>
          <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-2">
            {c.sector}
          </p>
          <h3
            className={`${
              size === "large"
                ? "text-[22px] md:text-[28px]"
                : "text-[18px] md:text-[20px]"
            } font-medium tracking-[-0.02em] leading-[1.15] text-[var(--2pt-black)] [text-wrap:balance]`}
          >
            {c.client}
            <span className="text-[var(--2pt-black)]/40"> — {c.title}</span>
          </h3>
        </div>
        <div
          className={`${
            size === "large" ? "col-span-4" : "col-span-3"
          } flex justify-end`}
        >
          <span className="text-[10px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-black)]/40">
            {c.year}
          </span>
        </div>
      </div>
    </Link>
  )
}
