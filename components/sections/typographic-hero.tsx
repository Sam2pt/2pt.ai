"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

/**
 * TypographicHero — the hero as a typographic cover.
 *
 * No hero image. No video. The visual medium IS type, at Pentagram
 * scale on a black canvas, with mono system chrome and a brand roster
 * as the only ornament. Honest answer to "images are pixelated" and
 * "feels corporate": demote the image dependency, let the voice work.
 */

const BRANDS = [
  "Mars",
  "Yamaha",
  "Fortnum & Mason",
  "Barker Beds",
  "Harken",
  "NCR",
  "RWS",
  "Pedigree",
  "Dreamies",
  "Yazoo",
]

function useClock(tz: string) {
  const [v, setV] = useState("··:··")
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: tz,
      })
    setV(fmt())
    const id = setInterval(() => setV(fmt()), 1000)
    return () => clearInterval(id)
  }, [tz])
  return v
}

export function TypographicHero() {
  const nyc = useClock("America/New_York")
  const ldn = useClock("Europe/London")
  return (
    <section
      aria-label="Hero"
      className="relative bg-[var(--2pt-black)] text-[var(--2pt-white)] min-h-dvh flex flex-col overflow-hidden"
    >
      {/* Top system strip */}
      <div className="relative z-10 flex items-center justify-between px-6 md:px-12 lg:px-16 pt-16 md:pt-20 text-[10px] font-mono tracking-[0.3em] uppercase">
        <div className="flex items-center gap-3 text-[var(--2pt-white)]/70">
          <span className="relative inline-flex w-1.5 h-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--2pt-green)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--2pt-green)]" />
          </span>
          <span className="text-[var(--2pt-white)]/80">Live</span>
          <span className="text-[var(--2pt-white)]/30">·</span>
          <span className="text-[var(--2pt-white)]/65 hidden md:inline">Two Point Technologies</span>
        </div>
        <div className="flex items-center gap-6 text-[var(--2pt-white)]/55">
          <span>
            <span className="text-[var(--2pt-white)]/35 mr-2">NYC</span>
            <span className="tabular-nums">{nyc}</span>
          </span>
          <span>
            <span className="text-[var(--2pt-white)]/35 mr-2">LDN</span>
            <span className="tabular-nums">{ldn}</span>
          </span>
        </div>
      </div>

      {/* Typographic cover, centered vertically */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-16 md:pb-24 lg:pb-28 max-w-[1800px] mx-auto w-full">
        <h1
          className="font-semibold tracking-[-0.045em] leading-[0.86] text-[var(--2pt-white)] [text-wrap:balance]"
          style={{ fontSize: "clamp(56px, 11.5vw, 220px)" }}
        >
          <span className="block">Old world.</span>
          <span className="block text-[var(--2pt-green)]">New world.</span>
          <span className="block">One studio.</span>
        </h1>

        <p className="mt-12 md:mt-16 text-[17px] md:text-[22px] leading-[1.4] text-[var(--2pt-white)]/85 max-w-[640px] font-medium">
          We take products and activations from zero to 100. Integrated
          marketing. AI engineers alongside. Owned by you.
        </p>

        {/* Brand roster */}
        <div className="mt-14 md:mt-20 border-t border-[var(--2pt-white)]/15 pt-10 md:pt-12">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/55 mb-5 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            Work for
          </p>
          <ul
            className="flex flex-wrap items-baseline gap-x-5 md:gap-x-7 gap-y-2 font-medium text-[var(--2pt-white)]/90 tracking-[-0.025em]"
            style={{ fontSize: "clamp(20px, 2.2vw, 36px)" }}
          >
            {BRANDS.map((b, i) => (
              <li key={b} className="inline-flex items-baseline gap-x-5 md:gap-x-7">
                <span>{b}.</span>
                {i < BRANDS.length - 1 ? (
                  <span aria-hidden className="w-1 h-1 rounded-full bg-[var(--2pt-green)] self-center translate-y-[-1px]" />
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer row */}
        <div className="mt-14 md:mt-20 flex items-end justify-between gap-6">
          <p className="text-[10px] md:text-[11px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/45 max-w-[480px] leading-[1.6]">
            Integrated innovation studio for the intelligent age.
            <br className="hidden md:block" />
            NYC + LDN · Anthropic Claude Partner Network.
          </p>
          <Link
            href="#work"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-white)]/80 hover:text-[var(--2pt-white)] transition-colors duration-500 border-b border-[var(--2pt-white)]/25 hover:border-[var(--2pt-green)] pb-1 whitespace-nowrap"
          >
            The work
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-y-0.5 inline-block">
              ↓
            </span>
          </Link>
        </div>
      </div>

      {/* Subtle ambient green wash bottom-right, nothing else */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 82% 80%, rgba(74,222,128,0.14) 0%, transparent 60%)",
        }}
      />
    </section>
  )
}
