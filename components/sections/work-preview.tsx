import Link from "next/link"
import { PosterTile } from "@/components/ui/poster-tile"
import { FEATURED_CASES } from "@/lib/cases"

/**
 * WorkPreview — homepage tease.
 *
 * Shows the first three featured cases as a tile strip and links through
 * to /work for the full index. Each tile links to its own /work/[slug].
 */

export function WorkPreview() {
  const cases = FEATURED_CASES.slice(0, 3)

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
                <span className="text-[var(--2pt-black)]/30 mr-2">Work</span>
                Selected from the shelf
              </span>
            </div>
            <h2 className="text-[44px] md:text-[72px] lg:text-[80px] font-medium tracking-[-0.03em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance] max-w-[900px]">
              <span className="block">Work that ships</span>
              <span className="block text-[var(--2pt-black)]/55">
                and stays shipped.
              </span>
            </h2>
          </div>
          <Link
            href="/work"
            className="group self-start md:self-end inline-flex items-baseline gap-3 text-[13px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1 whitespace-nowrap"
          >
            All work ({FEATURED_CASES.length})
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* 3-tile grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {cases.map((c, i) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className="group block"
              aria-label={`Open the ${c.client} case study`}
            >
              <PosterTile
                accent={c.accent}
                primitive={c.primitive}
                aspect="4/5"
                index={(i + 1).toString().padStart(2, "0")}
                imageSrc={c.imageSrc}
                imageAlt={c.client}
                className="transition-transform duration-[900ms] group-hover:scale-[1.01]"
              />
              <div className="mt-6">
                <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-2">
                  {c.sector}
                </p>
                <h3 className="text-[20px] md:text-[24px] font-medium tracking-[-0.025em] leading-[1.15] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500 [text-wrap:balance]">
                  {c.client}. {c.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
