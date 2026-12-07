"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { INDUSTRIES, WORK_SPOTLIGHT, cardMetric, type CaseStudy, type Industry } from "@/lib/cases"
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

  const filtered = filter === "All" ? cases : cases.filter((c) => c.industry === filter)
  // The spotlight case leads full width whenever it's in the current filter.
  const spotlight = filtered.find((c) => c.slug === WORK_SPOTLIGHT.slug)
  const shown = spotlight ? filtered.filter((c) => c !== spotlight) : filtered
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
        {filtered.length} {filtered.length === 1 ? "case" : "cases"} shown
      </p>

      {spotlight ? <SpotlightPanel key={`spot-${filter}`} case={spotlight} /> : null}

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

/** Full-width featured card. The face does the validating; the copy stays short. */
function SpotlightPanel({ case: c }: { case: CaseStudy }) {
  const tone = caseTone(c.slug)
  const metrics = c.metrics.slice(0, 3)
  return (
    <Link
      href={`/work/${c.slug}`}
      aria-label={`Open the ${c.client} case study`}
      className="group mb-5 md:mb-6 min-[1920px]:mb-8 grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-[var(--2pt-black)]/10 bg-[var(--2pt-white)] transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transition-none animate-[fadeIn_0.5s_ease-out]"
    >
      <div className="relative lg:col-span-7 aspect-[4/3] md:aspect-[16/9] lg:aspect-auto lg:min-h-[560px] overflow-hidden bg-[var(--2pt-black)]">
        <div className="absolute inset-0 case-ken-burns">
          <Image
            src={WORK_SPOTLIGHT.image}
            alt={`${WORK_SPOTLIGHT.validator.replace("Co-owned by ", "")} for ${c.client}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            quality={88}
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            style={{ objectPosition: WORK_SPOTLIGHT.imagePosition }}
          />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <span className="absolute top-5 left-5 md:top-6 md:left-6 inline-flex items-center gap-2 px-3 py-1.5 text-[10px] font-mono tracking-[0.25em] uppercase" style={{ backgroundColor: tone.bg, color: tone.ink }}>
          Featured case
        </span>
        <p className="absolute bottom-5 left-5 md:bottom-7 md:left-7 text-white text-[13px] md:text-[15px] font-medium tracking-[-0.01em]">
          {WORK_SPOTLIGHT.validator}
        </p>
      </div>

      <div className="lg:col-span-5 flex flex-col p-6 md:p-10 min-[1920px]:p-12">
        <p className="flex items-center gap-2.5 text-[10px] font-mono tracking-[0.28em] uppercase text-[var(--2pt-black)]/50">
          <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
          {c.sector}
        </p>
        <h3 className="mt-6 font-semibold tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)]" style={{ fontSize: "clamp(36px, 4vw, 64px)" }}>
          {c.client}
        </h3>
        <p className="mt-4 text-[17px] md:text-[20px] leading-[1.35] tracking-[-0.01em] text-[var(--2pt-black)]/70 [text-wrap:balance]">
          {c.title}
        </p>

        <dl className="mt-auto pt-10 grid grid-cols-3 gap-4 md:gap-6 border-t border-[var(--2pt-black)]/10">
          {metrics.map((m) => (
            <div key={m.label} className="pt-6">
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-[22px] md:text-[30px] font-medium tracking-[-0.03em] leading-none tabular-nums text-[var(--2pt-black)] whitespace-nowrap">
                {m.value}
              </dd>
              <p aria-hidden className="mt-2 text-[9px] md:text-[10px] font-mono tracking-[0.16em] uppercase leading-[1.4] text-[var(--2pt-black)]/50">
                {m.label}
              </p>
            </div>
          ))}
        </dl>

        <span aria-hidden className="mt-8 inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-black)]/50 group-hover:text-[var(--2pt-black)] transition-[color,transform] duration-500 group-hover:translate-x-1">
          Read the case →
        </span>
      </div>
    </Link>
  )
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
