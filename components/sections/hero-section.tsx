"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { InteractiveCaseTile } from "@/components/ui/interactive-case-tile"
import { FEATURED_CASES } from "@/lib/cases"

/**
 * Hero — Molecular Sound-inspired edition.
 *
 * The tiles ARE the hero. First-paint shows:
 *   row 1  —  eyebrow strip (LIVE + city clocks)
 *   row 2  —  one-line brand statement (left) + micro-intro (right)
 *   row 3  —  three big landscape work tiles (the actual work, not a
 *              billboard about ourselves)
 *
 * This moves 2pt away from "lab demo" chrome and into "agency portfolio"
 * — content loud, chrome quiet. No streaming log, no stats strip, no
 * oversized stacked type. One assertion, three pieces of real work.
 */

function useTime() {
  const [t, setT] = useState<Date | null>(null)
  useEffect(() => {
    setT(new Date())
    const i = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(i)
  }, [])
  return t
}

const fmtTime = (t: Date | null, tz: "America/New_York" | "Europe/London") =>
  t
    ? t.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: tz,
      })
    : "··:··"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  const time = useTime()
  const cases = FEATURED_CASES.slice(0, 3)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] pt-28 md:pt-32 pb-20 md:pb-28 px-6 md:px-12">
      {/* Eyebrow strip */}
      <div
        className={`max-w-[1600px] mx-auto mb-14 md:mb-20 flex items-center justify-between text-[10px] font-mono tracking-[0.3em] uppercase transition-opacity duration-[1200ms] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="relative inline-flex w-1.5 h-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--2pt-green)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--2pt-green)]" />
          </span>
          <span className="text-[var(--2pt-black)]/70">Live</span>
          <span className="text-[var(--2pt-black)]/25 hidden md:inline">·</span>
          <span className="text-[var(--2pt-black)]/55 hidden md:inline">
            Two Point Technologies
          </span>
        </div>
        <div className="flex items-center gap-6 text-[var(--2pt-black)]/55">
          <span>
            <span className="text-[var(--2pt-black)]/35 mr-2">NYC</span>
            <span className="tabular-nums">{fmtTime(time, "America/New_York")}</span>
          </span>
          <span>
            <span className="text-[var(--2pt-black)]/35 mr-2">LDN</span>
            <span className="tabular-nums">{fmtTime(time, "Europe/London")}</span>
          </span>
        </div>
      </div>

      {/* Hero statement + intro */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end mb-16 md:mb-24">
        <h1
          className={`md:col-span-8 font-semibold tracking-[-0.045em] leading-[0.92] text-[var(--2pt-black)] [text-wrap:balance] transition-all duration-[1200ms] ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{
            fontSize: "clamp(44px, 7.4vw, 108px)",
            transitionDelay: "180ms",
          }}
        >
          The agency built for{" "}
          <span className="text-[var(--2pt-green)]">the AI era.</span>
        </h1>
        <div
          className={`md:col-span-4 transition-opacity duration-[1400ms] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "520ms" }}
        >
          <p className="text-[14px] md:text-[15px] leading-[1.6] text-[var(--2pt-black)]/70 max-w-[320px]">
            An AI consultancy for marketing departments. Strategy, creative,
            media, brand, customer intelligence, technology. Six disciplines,
            run by AI engineers alongside a senior studio team.
          </p>
          <p className="mt-4 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45">
            In partnership with{" "}
            <a
              href="https://www.anthropic.com/partners"
              className="text-[var(--2pt-black)]/75 hover:text-[var(--2pt-green)] transition-colors duration-500 border-b border-[var(--2pt-black)]/25 hover:border-[var(--2pt-green)] pb-px"
            >
              Anthropic
            </a>
          </p>
        </div>
      </div>

      {/* Work tiles — the hero */}
      <div
        className={`max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 transition-opacity duration-[1400ms] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "720ms" }}
      >
        {cases.map((c, i) => (
          <InteractiveCaseTile
            key={c.slug}
            case={c}
            index={(i + 1).toString().padStart(2, "0")}
            size="small"
          />
        ))}
      </div>

      {/* Footer row */}
      <div className="max-w-[1600px] mx-auto mt-16 md:mt-20 flex items-center justify-between text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
        <span>Selected work · {FEATURED_CASES.length.toString().padStart(2, "0")}</span>
        <Link
          href="/work"
          className="group inline-flex items-baseline gap-2 text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-px"
        >
          See all work
          <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </section>
  )
}
