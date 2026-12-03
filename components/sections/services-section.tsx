"use client"

import Link from "next/link"
import Image from "next/image"
import { SERVICES } from "@/lib/services"

/**
 * Services — the "what we sell" centrepiece.
 *
 * Previously six small tiles in a grid; now six full-row disciplines
 * with real client imagery, written capabilities, and a clear link
 * through to the detail page. Each row renders like a magazine
 * section: discipline name at scale, body text, image cluster.
 *
 * This is what a buyer reads to answer "what do you actually do."
 */

const SERVICE_IMAGES: Record<string, string[]> = {
  strategy: [
    "/images/work/yamaha/yamaha-highres-61.jpg",
    "/images/work/barker-beds/barker-crate.jpg",
  ],
  creative: [
    "/images/dreamies-osakashoot-highres-65.jpg",
    "/images/work/dreamies/dreamies-bite.png",
  ],
  media: [
    "/images/harkenall-1.jpg",
    "/images/work/harken-sweets/harken-walmart-purple.png",
  ],
  brand: [
    "/images/work/pedigree/pedigree-aleksandra-1.jpg",
    "/images/work/pedigree/pedigree-ecosystem.png",
  ],
  "customer-intelligence": [
    "/images/work/barker-beds/barker-puppy.jpg",
    "/images/work/barker-beds/barker-cordura.png",
  ],
  technology: [
    "/images/work/yamaha/yamaha-mopiano.png",
    "/images/work/harken-sweets/harken-crunchy.png",
  ],
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-24 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1700px] mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20 max-w-[1500px]">
          <div>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-6">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)] mr-3 translate-y-[-1px]" />
              What we do
            </p>
            <h2
              className="font-medium tracking-[-0.025em] leading-[1.02] text-[var(--2pt-black)] [text-wrap:balance]"
              style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
            >
              Six disciplines, one studio.{" "}
              <span className="text-[var(--2pt-black)]/55">
                Pick one, pick all six.
              </span>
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

        {/* Six rows */}
        <div className="border-t border-[var(--2pt-black)]/10">
          {SERVICES.map((s, idx) => {
            const images = SERVICE_IMAGES[s.slug] ?? []
            const alignRight = idx % 2 === 1
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-10 md:py-14 border-b border-[var(--2pt-black)]/10 hover:bg-[var(--2pt-black)]/[0.015] transition-colors duration-500"
              >
                {/* Index + name */}
                <div
                  className={`md:col-span-5 ${alignRight ? "md:order-2" : ""} flex flex-col justify-center`}
                >
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="text-[11px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-black)]/40">
                      {s.index}
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
                      Discipline
                    </span>
                  </div>
                  <h3
                    className="font-medium tracking-[-0.025em] leading-[0.98] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500"
                    style={{ fontSize: "clamp(40px, 6vw, 88px)" }}
                  >
                    {s.name}.
                  </h3>
                  <p className="mt-5 text-[15px] md:text-[17px] leading-[1.55] text-[var(--2pt-black)]/70 max-w-[480px]">
                    {s.lead}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-black)]/55">
                    {s.capabilities.slice(0, 3).map((cap) => (
                      <span key={cap.title} className="inline-flex items-baseline gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[var(--2pt-black)]/25" />
                        {cap.title}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image cluster */}
                <div
                  className={`md:col-span-7 ${alignRight ? "md:order-1" : ""} grid grid-cols-5 gap-3 md:gap-4 items-stretch`}
                >
                  {/* Big primary image */}
                  <div className="col-span-3 relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    {images[0] ? (
                      <Image
                        src={images[0]}
                        alt={`${s.name} — example`}
                        fill
                        sizes="(max-width: 768px) 60vw, 35vw"
                        className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-[var(--2pt-black)]/5" />
                    )}
                  </div>
                  {/* Secondary image */}
                  <div className="col-span-2 relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    {images[1] ? (
                      <Image
                        src={images[1]}
                        alt={`${s.name} — example`}
                        fill
                        sizes="(max-width: 768px) 40vw, 23vw"
                        className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-[var(--2pt-black)]/5" />
                    )}
                  </div>
                </div>

                {/* Arrow */}
                <span
                  aria-hidden
                  className="hidden md:inline-block absolute top-10 md:top-14 right-0 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/35 group-hover:text-[var(--2pt-black)] transition-colors duration-500"
                >
                  Read →
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
