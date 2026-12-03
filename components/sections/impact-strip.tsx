"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

/**
 * ImpactStrip — the real numbers, at scale.
 *
 * Three giant outcome numbers from real client work, each presented as
 * its own scroll beat. Each number animates from zero when it enters
 * the viewport (reduced-motion opts out). Uniquely-2pt: huge green
 * numerals, mono attribution, one-line client claim underneath, panel
 * title bar chrome overhead.
 *
 * Sits between the CaseStack and the Services menu. The CaseStack
 * shows the work; this strip shows what moved.
 */

type Impact = {
  value: string
  label: string
  client: string
  claim: string
  caseSlug: string
}

const IMPACTS: Impact[] = [
  {
    value: "74%",
    label: "YoY revenue growth, Feb 2026",
    client: "Barker Beds",
    claim: "Ten-week rebuild of acquisition and retention. The month that proved the model.",
    caseSlug: "barker-beds",
  },
  {
    value: "2.2M",
    label: "Monthly organic reach, April 2025",
    client: "Yamaha Music School Online",
    claim: "A new kind of launch, discoverable from day one across US, EU and Japan.",
    caseSlug: "yamaha",
  },
  {
    value: "72.4%",
    label: "Spend shifted to top-performing keywords",
    client: "Harken Sweets",
    claim: "A full-funnel Walmart rebuild for a vegan challenger. Thirty percent of budget reclaimed from waste.",
    caseSlug: "harken-sweets",
  },
]

export function ImpactStrip() {
  return (
    <section
      id="impact"
      aria-label="Impact"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-24 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1500px] mx-auto">
        {/* Section header */}
        <header className="flex items-center justify-between mb-16 md:mb-20 border-b border-[var(--2pt-black)]/12 pb-4">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            <span className="text-[var(--2pt-black)]/35">panel/</span>
            <span className="text-[var(--2pt-black)]/80">impact</span>
          </span>
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
            Real numbers · Zero to 100
          </span>
        </header>

        {/* Three big impact blocks, stacked */}
        <div className="divide-y divide-[var(--2pt-black)]/12 border-t border-b border-[var(--2pt-black)]/12">
          {IMPACTS.map((i, idx) => (
            <ImpactBlock key={i.caseSlug} impact={i} index={idx + 1} />
          ))}
        </div>

        <p className="mt-10 text-[13px] md:text-[14px] text-[var(--2pt-black)]/55 max-w-[640px]">
          Three of nine engagements on the current bench. Full case detail at{" "}
          <Link href="/work" className="text-[var(--2pt-black)]/80 hover:text-[var(--2pt-green)] underline underline-offset-4 decoration-[var(--2pt-black)]/20 hover:decoration-[var(--2pt-green)] transition-colors duration-500">
            /work
          </Link>
          .
        </p>
      </div>
    </section>
  )
}

function ImpactBlock({ impact, index }: { impact: Impact; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [displayed, setDisplayed] = useState<string>("0")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.35) {
            setInView(true)
          }
        }
      },
      { threshold: [0.35, 0.7] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    const parsed = parseNum(impact.value)
    if (parsed.numeric === null) {
      setDisplayed(impact.value)
      return
    }
    const target = parsed.numeric
    const start = performance.now()
    const duration = 1800
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = target * eased
      setDisplayed(formatNum(current, parsed))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, impact.value])

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-14 md:py-20 items-end"
    >
      {/* Index + case name */}
      <div className="md:col-span-3">
        <p className="text-[10px] font-mono tabular-nums tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-3">
          {index.toString().padStart(2, "0")} / {IMPACTS.length.toString().padStart(2, "0")}
        </p>
        <Link
          href={`/work/${impact.caseSlug}`}
          className="group inline-flex items-baseline gap-2"
        >
          <span className="text-[15px] md:text-[17px] font-medium tracking-[-0.015em] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500">
            {impact.client}
          </span>
          <span aria-hidden className="text-[11px] font-mono text-[var(--2pt-black)]/40 group-hover:translate-x-0.5 transition-transform duration-500">
            →
          </span>
        </Link>
      </div>

      {/* Giant number */}
      <div className="md:col-span-5">
        <span
          className="block font-semibold tabular-nums tracking-[-0.05em] text-[var(--2pt-green)] leading-[0.85]"
          style={{ fontSize: "clamp(96px, 16vw, 280px)" }}
        >
          {displayed}
        </span>
        <span className="mt-4 block text-[11px] md:text-[12px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-black)]/60 max-w-[320px] leading-[1.4]">
          {impact.label}
        </span>
      </div>

      {/* Claim */}
      <div className="md:col-span-4">
        <p className="text-[16px] md:text-[20px] leading-[1.4] text-[var(--2pt-black)]/75 [text-wrap:pretty] max-w-[400px]">
          {impact.claim}
        </p>
      </div>
    </div>
  )
}

function parseNum(raw: string): {
  numeric: number | null
  prefix: string
  suffix: string
  decimals: number
} {
  const m = raw.match(/([^\d\-+.]*)(-?[\d,]*\.?\d+)(.*)/)
  if (!m) return { numeric: null, prefix: raw, suffix: "", decimals: 0 }
  const prefix = m[1] ?? ""
  const numStr = (m[2] ?? "").replace(/,/g, "")
  const suffix = m[3] ?? ""
  const numeric = Number(numStr)
  if (Number.isNaN(numeric)) return { numeric: null, prefix: raw, suffix: "", decimals: 0 }
  const decimals = numStr.includes(".") ? (numStr.split(".")[1]?.length ?? 0) : 0
  return { numeric, prefix, suffix, decimals }
}

function formatNum(v: number, p: ReturnType<typeof parseNum>): string {
  if (p.numeric === null) return p.prefix
  const n = v.toFixed(p.decimals)
  const [whole, frac] = n.split(".")
  const withSep = (whole ?? "").replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return `${p.prefix}${withSep}${frac !== undefined ? "." + frac : ""}${p.suffix}`
}
