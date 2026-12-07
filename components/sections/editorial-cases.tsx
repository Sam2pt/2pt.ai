"use client"

import { CaseVisual } from "@/components/work/case-visual"
import { caseTone } from "@/lib/work-tones"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { CASES, FEATURED_CASES, cardMetric, type CaseStudy } from "@/lib/cases"

/**
 * EditorialCases — case presentation as editorial spreads.
 *
 * Replaces the full-viewport image takeover (CaseStack) with contained
 * spreads where typography dominates and the image sits inside a
 * controlled frame on the right. Solves the "pixelated at viewport
 * scale" problem by never letting the image run to viewport scale.
 *
 * Each spread: 12-col grid. Left 7 cols = typography stack with the
 * client name, title, big hero metric, services, body, read link.
 * Right 5 cols = image at 4/5 aspect inside a panel frame.
 */

export function EditorialCases() {
  return (
    <section
      id="work"
      aria-label="Selected work"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-24 md:py-36"
    >
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-16">
        {/* Section header */}
        <header className="flex items-end justify-between mb-16 md:mb-24 border-b border-[var(--2pt-black)]/12 pb-6">
          <div>
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60 flex items-center gap-3 mb-4">
              <span className="w-1.5 h-1.5" style={{ backgroundColor: "#2433E0" }} />
              Selected work
            </span>
            <h2
              className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
              style={{ fontSize: "clamp(36px, 5vw, 76px)" }}
            >
              The work.
            </h2>
          </div>
          <Link
            href="/work"
            className="group shrink-0 inline-flex items-center gap-3 h-11 md:h-12 px-5 md:px-6 bg-[var(--2pt-black)] text-white text-[11px] md:text-[12px] font-mono tracking-[0.2em] uppercase hover:bg-[#2433E0] transition-colors duration-500"
          >
            <span className="hidden sm:inline">See all {CASES.length} case studies</span>
            <span className="sm:hidden">All {CASES.length} cases</span>
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </header>

        {/* Spreads */}
        <div className="divide-y divide-[var(--2pt-black)]/12">
          {FEATURED_CASES.map((c, i) => (
            <Spread key={c.slug} case={c} index={i + 1} reverse={i % 2 === 1} />
          ))}
        </div>

        {/* Closing prompt: the four above are a sample, not the set */}
        <Link
          href="/work"
          className="group mt-16 md:mt-24 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-10 border-y border-[var(--2pt-black)]/12 py-10 md:py-14 hover:bg-[var(--2pt-white)] transition-colors duration-500"
        >
          <div>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/50 mb-4">
              {FEATURED_CASES.length} of {CASES.length} shown
            </p>
            <p className="font-semibold tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)] [text-wrap:balance]" style={{ fontSize: "clamp(32px, 4.6vw, 72px)" }}>
              See all {CASES.length} case studies.
            </p>
            <p className="mt-3 text-[15px] md:text-[17px] text-[var(--2pt-black)]/60">
              Mars Petcare, Accenture, Kyndryl, Fortnum &amp; Mason, Clifford Chance and more.
            </p>
          </div>
          <span
            aria-hidden
            className="shrink-0 inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 rounded-full bg-[var(--2pt-black)] text-white text-[24px] md:text-[32px] transition-all duration-500 group-hover:bg-[#2433E0] group-hover:translate-x-2"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  )
}

function Spread({
  case: c,
  index,
  reverse,
}: {
  case: CaseStudy
  index: number
  reverse: boolean
}) {
  const metric = cardMetric(c)
  const tone = caseTone(c.slug)
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [displayed, setDisplayed] = useState("0")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.3) setInView(true)
        }
      },
      { threshold: [0.3, 0.6] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || !metric) return
    const parsed = parseNum(metric.value)
    if (parsed.numeric === null) {
      setDisplayed(metric.value)
      return
    }
    const target = parsed.numeric
    const start = performance.now()
    const dur = 1600
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplayed(formatNum(target * eased, parsed))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, metric])

  return (
    <article
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 py-14 md:py-28 items-center"
    >
      {/* Typography stack */}
      <div className={`md:col-span-7 ${reverse ? "md:order-2" : ""}`}>
        <div className="flex items-baseline gap-4 mb-6">
          <span className="text-[10px] font-mono tabular-nums tracking-[0.3em] text-[var(--2pt-black)]/40">
            {index.toString().padStart(2, "0")} / {FEATURED_CASES.length.toString().padStart(2, "0")}
          </span>
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
            {c.sector}
          </span>
        </div>

        {c.logo ? (
          <h2 className="py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.logo.src}
              alt={c.client}
              width={c.logo.width}
              height={c.logo.height}
              className="w-auto"
              style={{ height: "clamp(40px, 5.6vw, 96px)" }}
            />
          </h2>
        ) : (
          <h2
            className="font-semibold tracking-[-0.04em] leading-[0.92] text-[var(--2pt-black)] [text-wrap:balance]"
            style={{ fontSize: "clamp(44px, 7vw, 120px)" }}
          >
            {c.client}.
          </h2>
        )}

        <p
          className="mt-6 text-[var(--2pt-black)]/75 max-w-[560px] font-medium [text-wrap:balance]"
          style={{ fontSize: "clamp(18px, 1.8vw, 28px)", lineHeight: 1.3 }}
        >
          {c.title}
        </p>

        {/* Metric moment */}
        {metric ? (
          <div className="mt-10 pt-8 border-t border-[var(--2pt-black)]/10 flex items-baseline gap-5 flex-wrap">
            <span
              className="font-semibold tabular-nums tracking-[-0.05em] leading-[0.85] text-[var(--2pt-black)]"
              style={{ fontSize: "clamp(60px, 8vw, 136px)" }}
            >
              {displayed}
            </span>
            <span className="inline-flex items-start gap-2 text-[10px] md:text-[11px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-black)]/55 max-w-[220px] leading-[1.4]">
              <span aria-hidden className="mt-[3px] w-2 h-2 shrink-0" style={{ backgroundColor: tone.bg }} />
              {metric.label}
            </span>
          </div>
        ) : null}

        {/* Services as mono tags */}
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/55">
          {c.services.map((s) => (
            <span key={s} className="inline-flex items-baseline gap-1.5">
              <span className="w-1 h-1 bg-[var(--2pt-black)]/25" />
              {s}
            </span>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href={`/work/${c.slug}`}
            className="group inline-flex items-center gap-3 px-5 h-11 border border-[var(--2pt-black)]/20 text-[var(--2pt-black)] hover:border-[var(--2pt-black)] transition-colors duration-300"
          >
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase">
              Read the case
            </span>
            <span aria-hidden className="text-sm group-hover:translate-x-0.5 transition-transform duration-500">
              →
            </span>
          </Link>
        </div>
      </div>

      <div className={`md:col-span-5 -order-1 ${reverse ? "md:order-1" : "md:order-none"}`}>
        <CaseVisual
          src={c.imageSrc}
          alt={c.client}
          slug={c.slug}
          variant="masthead"
          position={c.imagePosition}
          sizes="(max-width: 768px) 90vw, 40vw"
          className="max-w-[520px] mx-auto"
        />
      </div>
    </article>
  )
}

function parseNum(raw: string) {
  const m = raw.match(/([^\d\-+.]*)(-?[\d,]*\.?\d+)(.*)/)
  if (!m) return { numeric: null as number | null, prefix: raw, suffix: "", decimals: 0 }
  const prefix = m[1] ?? ""
  const numStr = (m[2] ?? "").replace(/,/g, "")
  const suffix = m[3] ?? ""
  const numeric = Number(numStr)
  if (Number.isNaN(numeric)) return { numeric: null as number | null, prefix: raw, suffix: "", decimals: 0 }
  const decimals = numStr.includes(".") ? (numStr.split(".")[1]?.length ?? 0) : 0
  return { numeric: numeric as number | null, prefix, suffix, decimals }
}

function formatNum(v: number, p: ReturnType<typeof parseNum>) {
  if (p.numeric === null) return p.prefix
  const n = v.toFixed(p.decimals)
  const [whole, frac] = n.split(".")
  const withSep = (whole ?? "").replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return `${p.prefix}${withSep}${frac !== undefined ? "." + frac : ""}${p.suffix}`
}
