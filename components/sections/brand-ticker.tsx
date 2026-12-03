"use client"

import { useEffect, useRef } from "react"

/**
 * BrandTicker — the client roster at display scale, moving.
 *
 * Big brand names scrolling horizontally. Reads as the proof line a
 * real studio puts up: "we have shipped for these brands." Duplicated
 * so the loop is seamless. Pause on hover, honours prefers-reduced-
 * motion by stopping the slide outright.
 *
 * Uniquely-2pt: period after every name, small green dots as cell
 * separators, mono label chrome around the edges.
 */

const BRANDS = [
  "Mars.",
  "Yamaha.",
  "Fortnum & Mason.",
  "Barker Beds.",
  "Harken.",
  "NCR.",
  "RWS.",
  "Pedigree.",
  "Dreamies.",
  "Yazoo.",
]

export function BrandTicker() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) el.style.animation = "none"
  }, [])

  return (
    <section
      aria-label="Brands we have shipped for"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-16 md:py-24 border-y border-[var(--2pt-black)]/12"
    >
      <div className="max-w-[1700px] mx-auto px-6 md:px-12 flex items-center justify-between mb-8">
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60 flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
          Who we have moved to 100
        </span>
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
          {BRANDS.length.toString().padStart(2, "0")} brands and counting
        </span>
      </div>

      {/* Marquee */}
      <div
        className="overflow-hidden"
        onMouseEnter={(e) => {
          const t = trackRef.current
          if (t) t.style.animationPlayState = "paused"
        }}
        onMouseLeave={() => {
          const t = trackRef.current
          if (t) t.style.animationPlayState = "running"
        }}
      >
        <div
          ref={trackRef}
          className="flex items-center gap-10 md:gap-16 whitespace-nowrap brand-marquee-track"
          style={{
            animation: "brand-marquee 56s linear infinite",
          }}
        >
          {[...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} className="inline-flex items-center gap-10 md:gap-16">
              <span
                className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
                style={{ fontSize: "clamp(44px, 7vw, 120px)" }}
              >
                {b}
              </span>
              <span
                aria-hidden
                className="inline-block w-2 h-2 rounded-full bg-[var(--2pt-green)] shrink-0"
              />
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes brand-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.3333%);
          }
        }
      `}</style>
    </section>
  )
}
