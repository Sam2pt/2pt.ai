"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

function ClientLogo({ name, domain }: { name: string; domain: string }) {
  const [failed, setFailed] = useState(false)
  const src = `https://favicone.com/${domain}?s=256`
  return (
    <li className="flex flex-col items-start gap-2.5">
      <div className="relative w-full h-10 md:h-12 flex items-center">
        {failed ? (
          <span
            className="font-medium tracking-[-0.025em] text-[var(--2pt-white)]/85"
            style={{ fontSize: "clamp(16px, 1.4vw, 22px)" }}
          >
            {name}.
          </span>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={src}
            alt={name}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-9 md:h-10 w-auto object-contain"
            style={{
              filter: "brightness(0) invert(1)",
              opacity: 0.9,
            }}
          />
        )}
      </div>
      <span className="text-[9px] md:text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-white)]/45">
        {name}
      </span>
    </li>
  )
}

/**
 * TypographicHero — the hero as a typographic cover.
 *
 * Headline: the category line, held at display scale.
 * Accented: NYC + LDN offices, Anthropic partnership.
 * Brand roster below as the proof surface. No hero image.
 */

/**
 * Clients rendered as real brand logos via the Favicone free logo
 * CDN (`https://favicone.com/{domain}?s={size}`). No API key needed,
 * returns a crisp logo per domain. We render each inside a monochrome-
 * inverted wrapper on the dark hero so brand-coloured logos read as a
 * coherent white wall; the brand name sits underneath as mono caption
 * and also acts as fallback for anything the API can't resolve.
 */
const BRANDS: Array<{ name: string; domain: string }> = [
  { name: "Mars", domain: "mars.com" },
  { name: "Pedigree", domain: "pedigree.com" },
  { name: "Dreamies", domain: "dreamies.co.uk" },
  { name: "Cesar", domain: "cesar.com" },
  { name: "Whiskas", domain: "whiskas.co.uk" },
  { name: "Yazoo", domain: "yazoo.co.uk" },
  { name: "Perfect Fit", domain: "perfectfit.com" },
  { name: "Yamaha", domain: "yamaha.com" },
  { name: "Walmart", domain: "walmart.com" },
  { name: "Marriott", domain: "marriott.com" },
  { name: "Instacart", domain: "instacart.com" },
  { name: "Sprouts", domain: "sprouts.com" },
  { name: "Fortnum & Mason", domain: "fortnumandmason.com" },
  { name: "Barker Beds", domain: "barkerbeds.com" },
  { name: "Harken Sweets", domain: "harkensweets.com" },
  { name: "NCR", domain: "ncr.com" },
  { name: "Declaration Partners", domain: "declarationpartners.com" },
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
          <span className="text-[var(--2pt-white)]/55">for the</span>{" "}
          <span className="text-[var(--2pt-green)]">intelligent age.</span>
        </h1>

        {/* Accents: offices + partnership + proof */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end">
          {/* Offices — accentuated */}
          <div className="md:col-span-5">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/55 mb-3 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              Two offices
            </p>
            <p
              className="font-semibold tracking-[-0.035em] leading-[0.95] text-[var(--2pt-white)]"
              style={{ fontSize: "clamp(32px, 4.4vw, 68px)" }}
            >
              New York. <span className="text-[var(--2pt-white)]/55">London.</span>
            </p>
          </div>

          {/* Partnership — accentuated */}
          <div className="md:col-span-5">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/55 mb-3 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              Foundation partner
            </p>
            <p
              className="font-semibold tracking-[-0.035em] leading-[0.95] text-[var(--2pt-white)]"
              style={{ fontSize: "clamp(32px, 4.4vw, 68px)" }}
            >
              Anthropic.{" "}
              <span className="text-[var(--2pt-white)]/55 text-[0.5em] font-medium">
                Claude Partner Network.
              </span>
            </p>
          </div>

          {/* Scroll cue */}
          <div className="md:col-span-2 flex md:justify-end">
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

        {/* Supporting promise */}
        <p className="mt-12 md:mt-16 text-[16px] md:text-[20px] leading-[1.45] text-[var(--2pt-white)]/80 max-w-[720px] font-medium">
          We take marketing from brief to in-market. Strategy, creative, media
          and the software underneath. Owned by you.
        </p>

        {/* Brand roster — real logos via Favicone, with text fallback */}
        <div className="mt-12 md:mt-16 border-t border-[var(--2pt-white)]/15 pt-8 md:pt-10">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/50 mb-6">
            Clients include
          </p>
          <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-6 gap-y-6">
            {BRANDS.map((b) => (
              <ClientLogo key={b.name} {...b} />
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
