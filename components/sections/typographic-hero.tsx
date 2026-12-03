"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

// Set in type rather than logos: favicon services return square app icons
// with opaque backgrounds, which collapse to white blocks on the dark hero.
const BRANDS = [
  "Mars",
  "Pedigree",
  "Dreamies",
  "Cesar",
  "Whiskas",
  "Yazoo",
  "Perfect Fit",
  "Yamaha",
  "Walmart",
  "Marriott",
  "Instacart",
  "Sprouts",
  "Fortnum & Mason",
  "Barker Beds",
  "Harken Sweets",
  "NCR",
  "Declaration Partners",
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

      {/* Main stack, bottom-anchored */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-14 md:pb-20 lg:pb-24 max-w-[1800px] mx-auto w-full">
        {/* Headline */}
        <h1
          className="font-semibold tracking-[-0.045em] leading-[0.86] text-[var(--2pt-white)] [text-wrap:balance] max-w-[1600px]"
          style={{ fontSize: "clamp(44px, 8.4vw, 168px)" }}
        >
          The integrated innovation studio{" "}
          <span className="text-[var(--2pt-white)]/55">for</span>{" "}
          <span className="text-[var(--2pt-green)]">market activation.</span>
        </h1>

        {/* Supporting promise — treated bigger than the credentials */}
        <p className="mt-10 md:mt-14 text-[18px] md:text-[26px] lg:text-[32px] leading-[1.3] text-[var(--2pt-white)]/85 max-w-[1100px] font-medium [text-wrap:balance]">
          We take marketing from brief to in-market. Treat it like a capital
          investment. <span className="text-[var(--2pt-green)]">Owned by you.</span>
        </p>

        {/* Credentials row — smaller, inline */}
        <div className="mt-10 md:mt-14 flex flex-wrap items-center gap-x-8 md:gap-x-10 gap-y-5 text-[11px] md:text-[13px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-white)]/70">
          <span className="inline-flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            <span className="text-[var(--2pt-white)]/85">New York</span>
            <span className="text-[var(--2pt-white)]/30">+</span>
            <span className="text-[var(--2pt-white)]/85">London</span>
          </span>

          <span className="h-3 w-px bg-[var(--2pt-white)]/20 hidden xl:inline-block" />

          <a
            href="https://www.anthropic.com/partners"
            className="group inline-flex items-center gap-2 hover:text-[var(--2pt-white)] transition-colors duration-500"
          >
            {/* Anthropic mark — a small typographic A, no raster logo */}
            <span
              aria-hidden
              className="inline-flex items-center justify-center w-4 h-4 border border-[var(--2pt-white)]/40 text-[9px] font-semibold tracking-normal text-[var(--2pt-white)]/85 rounded-[1px]"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              A
            </span>
            <span className="text-[var(--2pt-white)]/85">Anthropic</span>
            <span className="text-[var(--2pt-white)]/30">·</span>
            <span className="text-[var(--2pt-white)]/55">Claude Partner Network</span>
          </a>

          <span className="h-3 w-px bg-[var(--2pt-white)]/20 hidden xl:inline-block" />

          <Link
            href="#work"
            className="group inline-flex items-baseline gap-2 text-[var(--2pt-white)]/80 hover:text-[var(--2pt-white)] transition-colors duration-500 border-b border-[var(--2pt-white)]/25 hover:border-[var(--2pt-green)] pb-0.5"
          >
            The work
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-y-0.5 inline-block">
              ↓
            </span>
          </Link>
        </div>

        <div className="mt-12 md:mt-16 border-t border-[var(--2pt-white)]/15 pt-8 md:pt-10">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/50 mb-5">
            Clients include
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8">
            {BRANDS.map((name) => (
              <li
                key={name}
                className="border-t border-[var(--2pt-white)]/10 py-3 md:py-3.5 font-medium tracking-[-0.02em] text-[var(--2pt-white)]/85 whitespace-nowrap overflow-hidden text-ellipsis"
                style={{ fontSize: "clamp(15px, 1.25vw, 20px)" }}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subtle ambient green wash */}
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
