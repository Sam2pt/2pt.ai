"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { INDUSTRIES, cardMetric, type CaseStudy, type Industry } from "@/lib/cases"
import { caseTone } from "@/lib/work-tones"
import { CaseVisual } from "@/components/work/case-visual"

type Filter = Industry | "All"

const toParam = (f: Filter) => (f === "All" ? "" : f.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-"))
const fromParam = (p: string | null): Filter =>
  INDUSTRIES.find((i) => toParam(i) === p) ?? "All"

/**
 * The /work grid with an industry filter. The choice lives in the URL
 * (?industry=pet-care) so a filtered view can be shared.
 */
export function WorkGrid({ cases }: { cases: CaseStudy[] }) {
  const [filter, setFilter] = useState<Filter>("All")

  useEffect(() => {
    setFilter(fromParam(new URLSearchParams(window.location.search).get("industry")))
  }, [])

  const choose = (f: Filter) => {
    setFilter(f)
    const url = new URL(window.location.href)
    const p = toParam(f)
    if (p) url.searchParams.set("industry", p)
    else url.searchParams.delete("industry")
    window.history.replaceState(null, "", url)
  }

  const counts = useMemo(() => {
    const m = new Map<Filter, number>([["All", cases.length]])
    for (const c of cases) m.set(c.industry, (m.get(c.industry) ?? 0) + 1)
    return m
  }, [cases])

  const shown = filter === "All" ? cases : cases.filter((c) => c.industry === filter)
  const gridRef = useRef<HTMLDivElement>(null)
  useCardParallax(gridRef, filter)
  const options: Filter[] = ["All", ...INDUSTRIES.filter((i) => counts.get(i))]

  return (
    <>
      <div
        role="group"
        aria-label="Filter work by industry"
        className="mb-10 md:mb-12 flex gap-2 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {options.map((f) => {
          const active = f === filter
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => choose(f)}
              className={`shrink-0 inline-flex items-center gap-2.5 h-10 px-4 text-[13px] tracking-[-0.005em] border transition-colors duration-300 ${
                active
                  ? "bg-[var(--2pt-black)] text-white border-[var(--2pt-black)]"
                  : "bg-transparent text-[var(--2pt-black)]/70 border-[var(--2pt-black)]/15 hover:border-[var(--2pt-black)]/40 hover:text-[var(--2pt-black)]"
              }`}
            >
              {f}
              <span
                className={`text-[10px] font-mono tabular-nums ${active ? "text-white/60" : "text-[var(--2pt-black)]/40"}`}
              >
                {String(counts.get(f) ?? 0).padStart(2, "0")}
              </span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "case" : "cases"} shown
      </p>

      {/* With an odd count, the last card spans both tablet columns so no row is ragged. */}
      <div ref={gridRef} key={filter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 min-[1920px]:gap-8 animate-[fadeIn_0.5s_ease-out]">
        {shown.map((c, i) => (
          <CasePanel key={c.slug} case={c} feature={i === shown.length - 1 && shown.length % 2 === 1} />
        ))}
      </div>
    </>
  )
}

/**
 * Sets --p on each card: -1 as it enters at the bottom of the screen, 0 at the
 * middle, 1 as it leaves at the top. CaseVisual turns that into a small drift.
 * One passive scroll listener, batched to animation frames; off for reduced motion.
 */
function useCardParallax(ref: React.RefObject<HTMLDivElement | null>, key: string) {
  useEffect(() => {
    const grid = ref.current
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const cards = [...grid.querySelectorAll<HTMLElement>("[data-parallax]")]
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      for (const el of cards) {
        const r = el.getBoundingClientRect()
        if (r.bottom < -100 || r.top > vh + 100) continue
        const p = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)
        el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(3))
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [ref, key])
}

function CasePanel({ case: c, feature = false }: { case: CaseStudy; feature?: boolean }) {
  const heroMetric = cardMetric(c)
  const tone = caseTone(c.slug)
  return (
    <Link
      href={`/work/${c.slug}`}
      aria-label={`Open the ${c.client} case study`}
      data-parallax
      className={`group flex flex-col h-full overflow-hidden transition-transform duration-500 hover:-translate-y-1 ${
        feature ? "md:col-span-2 lg:col-span-1" : ""
      }`}
    >
      <CaseVisual
        src={c.imageSrc}
        alt={c.client}
        slug={c.slug}
        variant="card"
        position={c.imagePosition}
        sizes={feature ? "(max-width: 1024px) 100vw, 33vw" : "(max-width: 768px) 100vw, 33vw"}
        aspectClassName={feature ? "aspect-[4/5] md:aspect-[16/9] lg:aspect-[4/5]" : undefined}
        frameClassName={
          feature
            ? "top-[12%] right-[12%] bottom-0 left-[12%] md:top-[10%] md:right-[8%] md:left-[46%] lg:top-[12%] lg:right-[12%] lg:left-[12%]"
            : undefined
        }
      />

      <div className="flex-1 flex flex-col bg-[var(--2pt-white)] border border-t-0 border-[var(--2pt-black)]/10">
        <div className="flex-1 px-5 md:px-6 pt-5 md:pt-6 pb-4">
          <h3 className="flex items-center gap-2.5 text-[22px] md:text-[26px] min-[1920px]:text-[30px] font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]">
            <span aria-hidden className="w-2 h-2 shrink-0" style={{ backgroundColor: tone.bg }} />
            {c.client}
          </h3>
          <p className="mt-2 text-[14px] md:text-[15px] leading-[1.45] text-[var(--2pt-black)]/60 [text-wrap:balance]">
            {c.title}
          </p>
        </div>

        <div className="mx-5 md:mx-6 py-4 md:py-5 flex items-end justify-between gap-4 border-t border-[var(--2pt-black)]/10">
          {heroMetric ? (
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="text-[22px] md:text-[26px] font-medium tabular-nums tracking-[-0.025em] leading-none whitespace-nowrap text-[var(--2pt-black)]">
                {heroMetric.value}
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase leading-[1.35] text-[var(--2pt-black)]/50">
                {heroMetric.label}
              </span>
            </div>
          ) : (
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50">
              {c.sector}
            </span>
          )}
          <span
            aria-hidden
            className="shrink-0 whitespace-nowrap text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/40 group-hover:text-[var(--2pt-black)] transition-[color,transform] duration-500 group-hover:translate-x-1"
          >
            Open →
          </span>
        </div>
      </div>
    </Link>
  )
}
