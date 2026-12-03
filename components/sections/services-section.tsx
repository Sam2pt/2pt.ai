import Link from "next/link"
import { PosterTile } from "@/components/ui/poster-tile"
import { SERVICES } from "@/lib/services"

/**
 * Services — homepage tease.
 *
 * Six small tiles. Each links through to /services/[slug]. Full discipline
 * detail lives on the dedicated services pages.
 */

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
                <span className="text-[var(--2pt-black)]/30 mr-2">Services</span>
                Six disciplines · One operating model
              </span>
            </div>
            <h2 className="text-[44px] md:text-[72px] lg:text-[80px] font-medium tracking-[-0.03em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance] max-w-[900px]">
              <span className="block">Agency work.</span>
              <span className="block text-[var(--2pt-black)]/55">
                Run by AI engineers.
              </span>
            </h2>
          </div>
          <Link
            href="/services"
            className="group self-start md:self-end inline-flex items-baseline gap-3 text-[13px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1 whitespace-nowrap"
          >
            All services ({SERVICES.length})
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* 6-tile mini grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group block"
            >
              <PosterTile
                accent={s.accent}
                primitive={
                  s.accent === "green"
                    ? "mesh"
                    : s.accent === "cyan"
                      ? "arc"
                      : s.accent === "violet"
                        ? "contour"
                        : s.accent === "amber"
                          ? "wedge"
                          : s.accent === "rose"
                            ? "orb"
                            : "spire"
                }
                aspect="4/5"
                index={s.index}
                className="transition-transform duration-[900ms] group-hover:scale-[1.02]"
              />
              <div className="mt-4">
                <p className="text-[9px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-black)]/40 mb-1.5">
                  {s.index}
                </p>
                <h3 className="text-[15px] md:text-[17px] font-medium tracking-[-0.015em] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500">
                  {s.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
