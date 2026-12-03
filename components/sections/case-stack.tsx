"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { FEATURED_CASES, type CaseStudy } from "@/lib/cases"

/**
 * CaseStack — the homepage IS the work.
 *
 * Six viewport-sized case slides. Each case picks a layout that suits
 * its specific media + metric so the stack reads as five distinct
 * compositions, not one template rotated five times:
 *
 *   cinematic         — full-bleed media, overlay bottom-aligned
 *   split             — media left half, giant type on canvas right
 *   oversize-metric   — metric is the hero visual, media sits inset
 *   takeover          — full-bleed video, floating pill overlay
 *   asymmetric        — media two-thirds, type stack one-third
 *
 * Shared across every layout:
 *   • Unified colour-grade filter so five shoots read as one world
 *   • Cursor-reactive parallax (subtle)
 *   • Ambient video overlay with IntersectionObserver play/pause
 *   • AnimatedMetric counts up when the slide enters view
 */

const INTRO = {
  eyebrow: "Integrated innovation studio · NYC · LDN",
  line1: "Old world. New world.",
  line2: "One studio.",
}

const IMAGE_FILTER = "brightness(0.82) contrast(1.08) saturate(0.88)"

export function CaseStack() {
  const cases = FEATURED_CASES.slice(0, 6)
  const [active, setActive] = useState(0)
  const stackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = stackRef.current
    if (!el) return
    const slides = Array.from(el.querySelectorAll<HTMLElement>("[data-case-slide]"))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.55) {
            const idx = Number((e.target as HTMLElement).dataset.index ?? "0")
            setActive(idx)
          }
        }
      },
      { threshold: [0.55, 0.9] },
    )
    for (const s of slides) io.observe(s)
    return () => io.disconnect()
  }, [])

  return (
    <section
      ref={stackRef}
      aria-label="Selected work"
      className="relative bg-[var(--2pt-black)] text-[var(--2pt-white)]"
    >
      {/* Slide counter */}
      <div className="pointer-events-none fixed top-20 right-6 md:right-10 z-30 flex items-center gap-4 text-[11px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/80 mix-blend-difference">
        <span className="tabular-nums">{(active + 1).toString().padStart(2, "0")}</span>
        <span className="relative inline-block w-20 h-px bg-[var(--2pt-white)]/25 overflow-hidden">
          <span
            className="absolute inset-y-0 left-0 bg-[var(--2pt-green)] transition-[width] duration-700 ease-out"
            style={{ width: `${((active + 1) / cases.length) * 100}%` }}
          />
        </span>
        <span className="tabular-nums text-[var(--2pt-white)]/55">
          {cases.length.toString().padStart(2, "0")}
        </span>
      </div>

      {cases.map((c, i) => (
        <CaseSlide
          key={c.slug}
          case={c}
          index={i}
          intro={i === 0 ? INTRO : undefined}
        />
      ))}
    </section>
  )
}

/* ────────────────────────────────────────────────────────────────── */

function CaseSlide({
  case: c,
  index,
  intro,
}: {
  case: CaseStudy
  index: number
  intro?: typeof INTRO
}) {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const visible = e.isIntersecting && e.intersectionRatio > 0.4
          setInView(visible)
          const v = videoRef.current
          if (v) {
            if (visible) v.play().catch(() => {})
            else v.pause()
          }
        }
      },
      { threshold: [0.4, 0.8] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x, y })
  }
  const onLeave = () => setTilt({ x: 0, y: 0 })

  const mediaProps = {
    c,
    videoRef,
    tilt,
    index,
  }

  const layout = intro ? "intro" : (c.slideLayout ?? "cinematic")

  return (
    <div
      ref={ref}
      data-case-slide
      data-index={index}
      className="relative w-full h-dvh min-h-[620px] overflow-hidden"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Layouts */}
      {layout === "intro" && intro && <IntroLayout {...mediaProps} intro={intro} inView={inView} />}
      {layout === "cinematic" && <CinematicLayout {...mediaProps} inView={inView} />}
      {layout === "split" && <SplitLayout {...mediaProps} inView={inView} />}
      {layout === "oversize-metric" && <OversizeMetricLayout {...mediaProps} inView={inView} />}
      {layout === "takeover" && <TakeoverLayout {...mediaProps} inView={inView} />}
      {layout === "asymmetric" && <AsymmetricLayout {...mediaProps} inView={inView} />}
    </div>
  )
}

/* ─────────────────────── Shared media primitive ─────────────────────── */

function FullBleedMedia({
  c,
  tilt,
  videoRef,
  priority,
  position = "absolute inset-0",
}: {
  c: CaseStudy
  tilt: { x: number; y: number }
  videoRef: React.RefObject<HTMLVideoElement | null>
  priority?: boolean
  position?: string
}) {
  return (
    <div className={position}>
      {c.imageSrc ? (
        <Image
          src={c.imageSrc}
          alt={c.client}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: c.imagePosition ?? "center",
            transform: `scale(1.08) translate(${tilt.x * -14}px, ${tilt.y * -14}px)`,
            transition: "transform 1200ms cubic-bezier(0.22,1,0.36,1)",
            filter: IMAGE_FILTER,
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-[var(--2pt-black)]" />
      )}
      {c.videoSrc ? (
        <video
          ref={videoRef}
          src={c.videoSrc}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            objectPosition: c.imagePosition ?? "center",
            transform: `scale(1.08) translate(${tilt.x * -14}px, ${tilt.y * -14}px)`,
            transition: "transform 1200ms cubic-bezier(0.22,1,0.36,1)",
            filter: IMAGE_FILTER,
          }}
        />
      ) : null}
      {/* Unified wash */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none mix-blend-color"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,30,20,0.18) 0%, rgba(74,222,128,0.05) 50%, rgba(10,30,20,0.28) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.1] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1.2px)",
          backgroundSize: "3px 3px",
        }}
      />
    </div>
  )
}

function DarkOverlay({ variant }: { variant: "bottom" | "all" | "top" | "none" }) {
  if (variant === "none") return null
  const bg =
    variant === "bottom"
      ? "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.12) 40%, rgba(10,10,10,0.55) 75%, rgba(10,10,10,0.92) 100%)"
      : variant === "top"
        ? "linear-gradient(180deg, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.2) 40%, rgba(10,10,10,0) 100%)"
        : "linear-gradient(180deg, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.3) 40%, rgba(10,10,10,0.6) 100%)"
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: bg }} />
  )
}

/* ─────────────────────── Shared pieces ─────────────────────── */

function ReadLink({ slug }: { slug: string }) {
  return (
    <Link
      href={`/work/${slug}`}
      className="group inline-flex items-center gap-3 px-5 h-11 rounded-full bg-[var(--2pt-white)] text-[var(--2pt-black)] hover:bg-[var(--2pt-green)] transition-colors duration-500"
    >
      <span className="text-[11px] font-mono tracking-[0.2em] uppercase">Read the case</span>
      <span aria-hidden className="text-sm group-hover:translate-x-0.5 transition-transform duration-500">
        →
      </span>
    </Link>
  )
}

function CaseEyebrow({ index, sector }: { index: number; sector: string }) {
  return (
    <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/60">
      Case {(index + 1).toString().padStart(2, "0")} · {sector}
    </p>
  )
}

/* ─────────────────────── Animated metric ─────────────────────── */

function AnimatedMetric({
  value,
  label,
  size = "lg",
  inView,
  align = "left",
}: {
  value: string
  label: string
  size?: "lg" | "xl" | "giant"
  inView: boolean
  align?: "left" | "right"
}) {
  const parsed = parseMetric(value)
  const [displayed, setDisplayed] = useState<string>(parsed.numeric ? "0" : value)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!inView || hasAnimated.current) return
    if (!parsed.numeric) {
      setDisplayed(value)
      hasAnimated.current = true
      return
    }
    hasAnimated.current = true
    const target = parsed.numeric
    const start = performance.now()
    const duration = 1400
    let rafId = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = target * eased
      setDisplayed(formatMetric(current, parsed))
      if (t < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, value, parsed])

  const fontSize =
    size === "giant"
      ? "clamp(140px, 24vw, 440px)"
      : size === "xl"
        ? "clamp(96px, 15vw, 260px)"
        : "clamp(64px, 9vw, 148px)"

  return (
    <div
      className={`flex ${
        align === "right" ? "flex-col items-end" : "flex-col items-start"
      } gap-4`}
    >
      <span
        className="font-semibold tracking-[-0.05em] text-[var(--2pt-green)] tabular-nums leading-[0.85]"
        style={{ fontSize }}
      >
        {displayed}
      </span>
      <span
        className={`text-[12px] md:text-[13px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-white)]/75 ${
          align === "right" ? "text-right" : ""
        } max-w-[320px] leading-[1.4]`}
      >
        {label}
      </span>
    </div>
  )
}

function parseMetric(raw: string): {
  numeric: number | null
  prefix: string
  suffix: string
  decimals: number
} {
  // Pulls the first numeric block out of a value string ("74%", "5x",
  // "$1.4M", "3.99", "2 stages") and records its prefix/suffix/precision
  // so the counter can re-render in the same shape as it counts up.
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

function formatMetric(v: number, p: ReturnType<typeof parseMetric>): string {
  if (p.numeric === null) return p.prefix
  const n = v.toFixed(p.decimals)
  // Reinsert thousand separators for large ints so "74" doesn't look
  // weirder on wake-up than "74%" settles.
  const [whole, frac] = n.split(".")
  const withSep = (whole ?? "").replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return `${p.prefix}${withSep}${frac !== undefined ? "." + frac : ""}${p.suffix}`
}

/* ─────────────────────── Layouts ─────────────────────── */

type LayoutProps = {
  c: CaseStudy
  index: number
  tilt: { x: number; y: number }
  videoRef: React.RefObject<HTMLVideoElement | null>
  inView: boolean
}

function IntroLayout({
  c,
  tilt,
  videoRef,
  intro,
}: LayoutProps & { intro: typeof INTRO }) {
  return (
    <>
      <FullBleedMedia c={c} tilt={tilt} videoRef={videoRef} priority />
      <DarkOverlay variant="all" />
      <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-14 lg:px-20 pb-16 md:pb-24 lg:pb-28 z-10">
        <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/70 mb-8 flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
          {intro.eyebrow}
        </p>
        <h1
          className="font-semibold tracking-[-0.04em] leading-[0.88] max-w-[1500px] [text-wrap:balance]"
          style={{ fontSize: "clamp(48px, 9vw, 168px)" }}
        >
          <span className="block text-[var(--2pt-white)]">Old world.</span>
          <span className="block text-[var(--2pt-white)]/55">
            <span className="text-[var(--2pt-green)]">New world.</span>
          </span>
          <span className="block text-[var(--2pt-white)]">One studio.</span>
        </h1>
        <p className="mt-10 text-[16px] md:text-[20px] leading-[1.45] text-[var(--2pt-white)]/85 max-w-[540px] font-medium [text-wrap:balance]">
          We take products and activations from zero to 100.
        </p>
        <p className="mt-4 text-[13px] md:text-[14px] leading-[1.55] text-[var(--2pt-white)]/60 max-w-[480px]">
          Ten years of hands-on marketing. AI engineers alongside. Anthropic Claude Partner Network.
        </p>
        <div className="mt-10 flex items-center gap-5 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-white)]/60">
          <span>Showing</span>
          <span className="text-[var(--2pt-white)]">{c.client}</span>
          <span className="text-[var(--2pt-white)]/35">·</span>
          <span>Scroll</span>
          <span aria-hidden className="translate-y-[1px]">↓</span>
        </div>
      </div>
    </>
  )
}

function CinematicLayout({ c, tilt, videoRef, index, inView }: LayoutProps) {
  const heroMetric = c.metrics[0]
  return (
    <>
      <FullBleedMedia c={c} tilt={tilt} videoRef={videoRef} />
      <DarkOverlay variant="bottom" />
      <div className="absolute inset-x-0 bottom-0 px-6 md:px-14 lg:px-20 pb-12 md:pb-16 lg:pb-20 z-10">
        <div className="flex items-end justify-between gap-10 flex-wrap">
          <div className="max-w-[1100px]">
            <CaseEyebrow index={index} sector={c.sector} />
            <h2
              className="mt-3 font-semibold tracking-[-0.035em] leading-[0.92] text-[var(--2pt-white)] [text-wrap:balance]"
              style={{ fontSize: "clamp(44px, 7vw, 108px)" }}
            >
              {c.client}.
            </h2>
            <p
              className="mt-4 text-[var(--2pt-white)]/85 max-w-[720px] [text-wrap:balance]"
              style={{ fontSize: "clamp(16px, 1.4vw, 22px)", lineHeight: 1.35 }}
            >
              {c.title}
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-5">
            {heroMetric ? (
              <AnimatedMetric value={heroMetric.value} label={heroMetric.label} align="right" size="xl" inView={inView} />
            ) : null}
            <ReadLink slug={c.slug} />
          </div>
        </div>
      </div>
    </>
  )
}

function SplitLayout({ c, tilt, videoRef, index, inView }: LayoutProps) {
  const heroMetric = c.metrics[0]
  return (
    <div className="relative w-full h-full grid grid-cols-1 md:grid-cols-12 bg-[var(--2pt-black)]">
      {/* Media left half */}
      <div className="relative md:col-span-7 h-[52vh] md:h-full overflow-hidden">
        <FullBleedMedia c={c} tilt={tilt} videoRef={videoRef} />
        <DarkOverlay variant="all" />
      </div>
      {/* Typography right half */}
      <div className="md:col-span-5 relative flex flex-col justify-between p-8 md:p-14 lg:p-16 bg-[var(--2pt-black)]">
        <div>
          <CaseEyebrow index={index} sector={c.sector} />
          <h2
            className="mt-8 font-semibold tracking-[-0.035em] leading-[0.92] text-[var(--2pt-white)] [text-wrap:balance]"
            style={{ fontSize: "clamp(40px, 5.6vw, 92px)" }}
          >
            {c.client}.
          </h2>
          <p
            className="mt-6 text-[var(--2pt-white)]/80 [text-wrap:pretty] max-w-[480px]"
            style={{ fontSize: "clamp(16px, 1.3vw, 20px)", lineHeight: 1.4 }}
          >
            {c.title}
          </p>
        </div>

        {/* Metric stack: hero + two secondary */}
        <div className="mt-10 space-y-6">
          {heroMetric ? (
            <AnimatedMetric value={heroMetric.value} label={heroMetric.label} size="xl" inView={inView} />
          ) : null}
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[var(--2pt-white)]/15">
            {c.metrics.slice(1, 3).map((m) => (
              <div key={m.label}>
                <div className="text-[22px] md:text-[28px] font-medium tabular-nums text-[var(--2pt-white)] tracking-[-0.02em]">
                  {m.value}
                </div>
                <div className="mt-2 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-white)]/55 leading-[1.4]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-4">
            <ReadLink slug={c.slug} />
          </div>
        </div>
      </div>
    </div>
  )
}

function OversizeMetricLayout({ c, tilt, videoRef, index, inView }: LayoutProps) {
  const heroMetric = c.metrics[0]
  return (
    <>
      <FullBleedMedia c={c} tilt={tilt} videoRef={videoRef} />
      <DarkOverlay variant="all" />
      {/* Giant metric occupies most of the viewport */}
      <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-14 lg:px-20 z-10">
        <CaseEyebrow index={index} sector={c.sector} />
        <p className="mt-4 text-[14px] md:text-[17px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-white)]/80">
          {c.client}
        </p>
        {heroMetric ? (
          <div className="mt-2 mb-6">
            <AnimatedMetric
              value={heroMetric.value}
              label={heroMetric.label}
              size="giant"
              inView={inView}
            />
          </div>
        ) : null}
        <p
          className="mt-4 text-[var(--2pt-white)]/85 max-w-[720px] [text-wrap:balance]"
          style={{ fontSize: "clamp(18px, 1.6vw, 26px)", lineHeight: 1.3 }}
        >
          {c.title}
        </p>
        <div className="mt-10">
          <ReadLink slug={c.slug} />
        </div>
      </div>
    </>
  )
}

function TakeoverLayout({ c, tilt, videoRef, index, inView }: LayoutProps) {
  const heroMetric = c.metrics[0]
  return (
    <>
      <FullBleedMedia c={c} tilt={tilt} videoRef={videoRef} />
      <DarkOverlay variant="none" />
      {/* Floating pill overlay bottom-left */}
      <div className="absolute inset-x-0 bottom-0 px-6 md:px-14 lg:px-20 pb-12 md:pb-16 lg:pb-20 z-10">
        <div className="inline-flex flex-col items-start gap-5 p-6 md:p-8 rounded-2xl backdrop-blur-xl bg-[var(--2pt-black)]/55 border border-[var(--2pt-white)]/10 max-w-[640px]">
          <CaseEyebrow index={index} sector={c.sector} />
          <h2
            className="font-semibold tracking-[-0.035em] leading-[0.95] text-[var(--2pt-white)]"
            style={{ fontSize: "clamp(32px, 4.8vw, 68px)" }}
          >
            {c.client}.
          </h2>
          <p className="text-[var(--2pt-white)]/80 max-w-[520px] [text-wrap:balance]" style={{ fontSize: "clamp(15px, 1.2vw, 19px)", lineHeight: 1.4 }}>
            {c.title}
          </p>
          <div className="flex items-end gap-8 pt-2 flex-wrap">
            {heroMetric ? (
              <AnimatedMetric value={heroMetric.value} label={heroMetric.label} size="xl" inView={inView} />
            ) : null}
            <ReadLink slug={c.slug} />
          </div>
        </div>
      </div>
    </>
  )
}

function AsymmetricLayout({ c, tilt, videoRef, index, inView }: LayoutProps) {
  const heroMetric = c.metrics[0]
  return (
    <div className="relative w-full h-full grid grid-cols-1 md:grid-cols-12 bg-[var(--2pt-black)]">
      {/* Type stack left 4/12 */}
      <div className="md:col-span-4 relative flex flex-col justify-between p-8 md:p-14 lg:p-16 bg-[var(--2pt-black)] z-10">
        <div>
          <CaseEyebrow index={index} sector={c.sector} />
          <h2
            className="mt-8 font-semibold tracking-[-0.035em] leading-[0.92] text-[var(--2pt-white)] [text-wrap:balance]"
            style={{ fontSize: "clamp(36px, 5vw, 80px)" }}
          >
            {c.client}.
          </h2>
          <p
            className="mt-5 text-[var(--2pt-white)]/80 [text-wrap:pretty]"
            style={{ fontSize: "clamp(16px, 1.3vw, 20px)", lineHeight: 1.4 }}
          >
            {c.title}
          </p>
          {/* Secondary-image inset — rare and small */}
          {c.secondaryImageSrc ? (
            <div className="mt-10 relative w-full max-w-[280px] aspect-[4/3] overflow-hidden">
              <Image
                src={c.secondaryImageSrc}
                alt={`${c.client} — detail`}
                fill
                sizes="280px"
                className="object-cover"
                style={{ filter: IMAGE_FILTER }}
              />
            </div>
          ) : null}
        </div>
        <div className="mt-10 space-y-5">
          {heroMetric ? (
            <AnimatedMetric value={heroMetric.value} label={heroMetric.label} size="xl" inView={inView} />
          ) : null}
          <ReadLink slug={c.slug} />
        </div>
      </div>
      {/* Media right 8/12 */}
      <div className="md:col-span-8 relative h-[52vh] md:h-full overflow-hidden">
        <FullBleedMedia c={c} tilt={tilt} videoRef={videoRef} />
      </div>
    </div>
  )
}
