"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { SERVICES } from "@/lib/services"
import { TONES } from "@/lib/palette"
import { serviceTone } from "@/lib/work-tones"

// Set in type rather than logos: favicon services return square app icons
// with opaque backgrounds, which collapse to white blocks on the dark hero.
const BRANDS = [
  "Mars",
  "Pedigree",
  "Dreamies",
  "Cesar",
  "Whiskas",
  "Perfect Fit",
  "Yazoo",
  "Lucozade",
  "Ribena",
  "FrieslandCampina",
  "Huel",
  "TikTok",
  "HSBC",
  "Yamaha",
  "Walmart",
  "Marriott",
  "Fortnum & Mason",
  "NCR",
  "Barker Beds",
  "Harken Sweets",
  "Dead Man's Fingers",
  "Packit",
  "Jolly Pets",
  "Declaration Partners",
]

const FIELD = { bg: "#08080A", ink: "#F4F1EC" }

function DisciplineTile({ slug, index, name, tagline, className = "" }: { slug: string; index: string; name: string; tagline: string; className?: string }) {
  const t = serviceTone(slug)
  return (
    <Link
      href={`/services/${slug}`}
      className={`group flex flex-col justify-between gap-6 p-4 md:p-5 min-h-[132px] md:min-h-[156px] transition-transform duration-500 hover:-translate-y-1 ${className}`}
      style={{ backgroundColor: t.bg, color: t.ink }}
    >
      <div className="flex items-start justify-between text-[10px] font-mono tracking-[0.22em] uppercase opacity-75">
        <span className="tabular-nums">{index}</span>
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          ↗
        </span>
      </div>
      <div>
        <div className="font-semibold tracking-[-0.025em] leading-[1.05] text-[19px] md:text-[22px] [text-wrap:balance]">
          {name}
        </div>
        <div className="mt-2 text-[12px] md:text-[13px] leading-[1.4] opacity-80 [text-wrap:pretty]">
          {tagline}
        </div>
      </div>
    </Link>
  )
}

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
      className="relative min-h-dvh flex flex-col overflow-hidden"
      style={{ backgroundColor: FIELD.bg, color: FIELD.ink, ["--hero-ink" as string]: FIELD.ink }}
    >
      {/* Palette mesh glowing through the black. Drifts slowly. */}
      <div
        aria-hidden
        className="hero-mesh absolute inset-[-20%] pointer-events-none"
        style={{
          background: [
            `radial-gradient(40% 45% at 78% 22%, ${TONES.cobaltPink.bg}cc 0%, transparent 70%)`,
            `radial-gradient(38% 42% at 18% 82%, ${TONES.oxbloodLilac.bg} 0%, transparent 72%)`,
            `radial-gradient(34% 40% at 58% 70%, ${TONES.tealPeach.bg}d9 0%, transparent 70%)`,
            `radial-gradient(22% 26% at 30% 18%, ${TONES.aubergineLime.bg} 0%, transparent 70%)`,
          ].join(", "),
          filter: "blur(40px)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, rgba(8,8,10,0) 55%, rgba(8,8,10,0.85) 100%)" }}
      />
      <style>{`
        @keyframes hero-mesh { 0%, 100% { transform: translate3d(0,0,0) scale(1) } 50% { transform: translate3d(-3%, 2%, 0) scale(1.06) } }
        .hero-mesh { animation: hero-mesh 22s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .hero-mesh { animation: none; } }
      `}</style>
      {/* Top system strip */}
      <div className="relative z-10 flex items-center justify-between max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-16 pt-16 md:pt-20 text-[10px] font-mono tracking-[0.3em] uppercase">
        <div className="flex items-center gap-3 text-[var(--hero-ink)]/70">
          <span className="relative inline-flex w-1.5 h-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--hero-ink)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--hero-ink)]" />
          </span>
          <span className="text-[var(--hero-ink)]/80">Live</span>
          <span className="text-[var(--hero-ink)]/30">·</span>
          <span className="text-[var(--hero-ink)]/65 hidden md:inline">Two Point Technologies</span>
        </div>
        <div className="flex items-center gap-6 text-[var(--hero-ink)]/55">
          <span>
            <span className="text-[var(--hero-ink)]/35 mr-2">NYC</span>
            <span className="tabular-nums">{nyc}</span>
          </span>
          <span>
            <span className="text-[var(--hero-ink)]/35 mr-2">LDN</span>
            <span className="tabular-nums">{ldn}</span>
          </span>
        </div>
      </div>

      {/* Main stack, bottom-anchored */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pt-32 md:pt-40 pb-16 md:pb-24 lg:pb-28 max-w-[1600px] mx-auto w-full">
        <h1
          className="font-semibold tracking-[-0.035em] leading-[1.02] text-[var(--hero-ink)] [text-wrap:balance] max-w-[1100px]"
          style={{ fontSize: "clamp(36px, 5vw, 92px)" }}
        >
          The integrated innovation studio for the{" "}
          intelligent age.
        </h1>

        <div className="mt-12 md:mt-16 flex flex-wrap items-center gap-x-8 md:gap-x-10 gap-y-5 text-[11px] md:text-[13px] font-mono tracking-[0.18em] uppercase text-[var(--hero-ink)]/70">
          <span className="inline-flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--hero-ink)]" />
            <span className="text-[var(--hero-ink)]/85">New York</span>
            <span className="text-[var(--hero-ink)]/30">+</span>
            <span className="text-[var(--hero-ink)]/85">London</span>
          </span>

          <span className="h-3 w-px bg-[var(--hero-ink)]/20 hidden xl:inline-block" />

          <a
            href="https://www.anthropic.com/partners"
            className="group inline-flex items-center gap-2 hover:text-[var(--hero-ink)] transition-colors duration-500"
          >
            {/* Anthropic mark — a small typographic A, no raster logo */}
            <span
              aria-hidden
              className="inline-flex items-center justify-center w-4 h-4 border border-[var(--hero-ink)]/40 text-[9px] font-semibold tracking-normal text-[var(--hero-ink)]/85 rounded-[1px]"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              A
            </span>
            <span className="text-[var(--hero-ink)]/85">Anthropic</span>
            <span className="text-[var(--hero-ink)]/30">·</span>
            <span className="text-[var(--hero-ink)]/55">Claude Partner Network</span>
          </a>

          <span className="h-3 w-px bg-[var(--hero-ink)]/20 hidden xl:inline-block" />

          <Link
            href="#work"
            className="group inline-flex items-baseline gap-2 text-[var(--hero-ink)]/80 hover:text-[var(--hero-ink)] transition-colors duration-500 border-b border-[var(--hero-ink)]/25 hover:border-[var(--hero-ink)] pb-0.5"
          >
            The work
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-y-0.5 inline-block">
              ↓
            </span>
          </Link>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-6 xl:grid-cols-5 gap-2 md:gap-3">
          {SERVICES.map((svc, i) => (
            <DisciplineTile
              key={svc.slug}
              slug={svc.slug}
              index={svc.index}
              name={svc.name}
              tagline={svc.tagline}
              className={`${i === SERVICES.length - 1 ? "col-span-2" : ""} ${i < 3 ? "md:col-span-2" : "md:col-span-3"} xl:col-span-1`}
            />
          ))}
        </div>

        <div className="mt-16 md:mt-20 border-t border-[var(--hero-ink)]/15 pt-8 md:pt-10">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--hero-ink)]/50 mb-5">
            Clients include
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-x-8">
            {BRANDS.map((name) => (
              <li
                key={name}
                className="border-t border-[var(--hero-ink)]/10 py-3 md:py-3.5 font-medium tracking-[-0.02em] leading-[1.2] text-[var(--hero-ink)]/85"
                style={{ fontSize: "clamp(15px, 1.25vw, 20px)" }}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </section>
  )
}
