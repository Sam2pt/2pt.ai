"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { FEATURED_CASES, type CaseStudy } from "@/lib/cases"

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
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] px-6 md:px-12 lg:px-16 py-24 md:py-36"
    >
      <div className="max-w-[1500px] mx-auto">
        {/* Section header */}
        <header className="flex items-center justify-between mb-16 md:mb-24 border-b border-[var(--2pt-black)]/12 pb-4">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            <span className="text-[var(--2pt-black)]/35">panel/</span>
            <span className="text-[var(--2pt-black)]/85">selected work</span>
          </span>
          <Link
            href="/work"
            className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1"
          >
            All work →
          </Link>
        </header>

        {/* Spreads */}
        <div className="divide-y divide-[var(--2pt-black)]/12">
          {FEATURED_CASES.slice(0, 3).map((c, i) => (
            <Spread key={c.slug} case={c} index={i + 1} reverse={i % 2 === 1} />
          ))}
        </div>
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
  const metric = c.metrics[0]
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
      className={`grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 py-20 md:py-28 items-center`}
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

        <h2
          className="font-semibold tracking-[-0.04em] leading-[0.92] text-[var(--2pt-black)] [text-wrap:balance]"
          style={{ fontSize: "clamp(44px, 7vw, 120px)" }}
        >
          {c.client}.
        </h2>

        <p
          className="mt-6 text-[var(--2pt-black)]/75 max-w-[560px] font-medium [text-wrap:balance]"
          style={{ fontSize: "clamp(18px, 1.8vw, 28px)", lineHeight: 1.3 }}
        >
          {c.title}
        </p>

        {/* Metric moment */}
        {metric ? (
          <div className="mt-10 pt-8 border-t border-[var(--2pt-black)]/12 flex items-baseline gap-5 flex-wrap">
            <span
              className="font-semibold tabular-nums tracking-[-0.05em] text-[var(--2pt-green)] leading-[0.85]"
              style={{ fontSize: "clamp(72px, 11vw, 180px)" }}
            >
              {displayed}
            </span>
            <span className="text-[10px] md:text-[12px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-black)]/60 max-w-[220px] leading-[1.4]">
              {metric.label}
            </span>
          </div>
        ) : null}

        {/* Services as mono tags */}
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/55">
          {c.services.map((s) => (
            <span key={s} className="inline-flex items-baseline gap-1.5">
              <span className="w-1 h-1 rounded-full bg-[var(--2pt-black)]/25" />
              {s}
            </span>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href={`/work/${c.slug}`}
            className="group inline-flex items-center gap-3 px-5 h-11 bg-[var(--2pt-black)] text-[var(--2pt-white)] hover:bg-[var(--2pt-green)] hover:text-[var(--2pt-black)] transition-colors duration-500"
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

      {/* Image panel — contained, not full-bleed */}
      <div className={`md:col-span-5 ${reverse ? "md:order-1" : ""}`}>
        <div className="relative w-full border border-[var(--2pt-black)]/12 bg-[var(--2pt-white)]">
          {/* Title bar */}
          <div className="flex items-center justify-between px-3 h-7 border-b border-[var(--2pt-black)]/10 bg-[var(--2pt-offwhite)]/60">
            <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-black)]/50">
              <span className="text-[var(--2pt-black)]/30">image/</span>
              <span className="text-[var(--2pt-black)]/75">{c.slug}</span>
            </span>
            <span className="text-[9px] font-mono tabular-nums tracking-[0.22em] text-[var(--2pt-black)]/40">
              {c.year}
            </span>
          </div>
          {c.imageSrc ? (
            <div className="relative w-full" style={{ aspectRatio: "4/5" }}>
              <Image
                src={c.imageSrc}
                alt={c.client}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                quality={95}
                className="object-cover"
                style={{ objectPosition: c.imagePosition ?? "center" }}
              />
            </div>
          ) : (
            <div
              className="relative w-full flex flex-col justify-between p-6 bg-[var(--2pt-offwhite)]"
              style={{ aspectRatio: "4/5" }}
            >
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/35">
                Image to follow
              </span>
              <span
                className="font-semibold tracking-[-0.03em] leading-[0.9] text-[var(--2pt-black)]/85"
                style={{ fontSize: "clamp(28px, 3vw, 44px)" }}
              >
                {c.client}.
              </span>
            </div>
          )}
        </div>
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
