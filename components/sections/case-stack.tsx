"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { FEATURED_CASES, type CaseStudy } from "@/lib/cases"

/**
 * CaseStack — the homepage IS the work.
 *
 * Six viewport-sized case posters stacked vertically with CSS scroll-
 * snap so each one centres as you scroll past. Each slide is a full-
 * bleed client image with a typographic overlay: huge client name,
 * one-line claim, one hero metric, a read link that routes to the
 * full case.
 *
 * The first slide carries the brand intro on top of Yamaha's hero
 * image, so the first impression is a client's work — not a block of
 * marketing copy about ourselves.
 *
 * No borders, no hairlines, no grid. Just picture after picture at
 * viewport scale. Cursor-reactive parallax on the image lets each
 * slide breathe without feeling static.
 */

const INTRO = {
  eyebrow: "Integrated innovation studio · NYC · LDN",
  line1: "An integrated innovation studio",
  line2: "for modern marketing.",
}

export function CaseStack() {
  const cases = FEATURED_CASES.slice(0, 6)
  const [active, setActive] = useState(0)
  const stackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = stackRef.current
    if (!el) return
    const slides = Array.from(
      el.querySelectorAll<HTMLElement>("[data-case-slide]"),
    )
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.55) {
            const idx = Number(
              (e.target as HTMLElement).dataset.index ?? "0",
            )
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
      style={{ scrollSnapType: "y proximity" }}
    >
      {/* Slide counter — floats top-right across all slides */}
      <div className="pointer-events-none fixed top-20 right-6 md:right-10 z-30 flex items-center gap-4 text-[11px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/80 mix-blend-difference">
        <span className="tabular-nums">
          {(active + 1).toString().padStart(2, "0")}
        </span>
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
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  // Play the slide's video only while the slide is in view; pause otherwise
  // so we don't burn five videos at once in the background.
  useEffect(() => {
    const el = ref.current
    const vid = videoRef.current
    if (!el || !vid) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.4) {
            vid.play().catch(() => {})
          } else {
            vid.pause()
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

  const heroMetric = c.metrics[0]

  return (
    <div
      ref={ref}
      data-case-slide
      data-index={index}
      className="relative w-full h-dvh min-h-[620px] overflow-hidden"
      style={{ scrollSnapAlign: "start" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Image poster + optional ambient video overlaid on top.
          Same color-graded treatment on every slide so the shoots share
          one editorial tone instead of competing with each other. */}
      {c.imageSrc ? (
        <Image
          src={c.imageSrc}
          alt={c.client}
          fill
          priority={index < 2}
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: c.imagePosition ?? "center",
            transform: `scale(1.08) translate(${tilt.x * -14}px, ${tilt.y * -14}px)`,
            transition: "transform 1200ms cubic-bezier(0.22,1,0.36,1)",
            filter: "brightness(0.82) contrast(1.08) saturate(0.88)",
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
            filter: "brightness(0.82) contrast(1.08) saturate(0.88)",
          }}
        />
      ) : null}

      {/* Shared green-shifted ambient wash — low-opacity gradient that
          tints every slide toward the brand accent so transitions feel
          like one reel, not five disparate posters. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none mix-blend-color"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,30,20,0.18) 0%, rgba(74,222,128,0.05) 50%, rgba(10,30,20,0.28) 100%)",
        }}
      />

      {/* Dark readability overlay — type-friendly gradient at bottom
          where the case caption lives, lighter at top. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: intro
            ? "linear-gradient(180deg, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.28) 30%, rgba(10,10,10,0.3) 55%, rgba(10,10,10,0.88) 100%)"
            : "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.12) 40%, rgba(10,10,10,0.55) 75%, rgba(10,10,10,0.92) 100%)",
        }}
      />

      {/* Fine grain layer — gives every slide the same film texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.12] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1.2px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* ─────────────────── FIRST SLIDE: PURE INTRO ─────────────────── */}
      {intro ? (
        <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-14 lg:px-20 pb-16 md:pb-24 lg:pb-28">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/70 mb-8 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            {intro.eyebrow}
          </p>
          <h1
            className="font-semibold tracking-[-0.035em] leading-[0.9] max-w-[1500px] [text-wrap:balance]"
            style={{ fontSize: "clamp(42px, 8vw, 140px)" }}
          >
            <span className="block text-[var(--2pt-white)]">{intro.line1}</span>
            <span className="block text-[var(--2pt-white)]/55">
              for{" "}
              <span className="text-[var(--2pt-green)]">modern marketing.</span>
            </span>
          </h1>
          <p className="mt-8 text-[14px] md:text-[17px] leading-[1.5] text-[var(--2pt-white)]/80 max-w-[560px] [text-wrap:pretty]">
            Creative, media, brand, data. And the software that runs
            underneath. Owned by you.
          </p>
          <div className="mt-10 flex items-center gap-5 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-white)]/60">
            <span>Showing</span>
            <span className="text-[var(--2pt-white)]">{c.client}</span>
            <span className="text-[var(--2pt-white)]/35">·</span>
            <span>Scroll</span>
            <span aria-hidden className="translate-y-[1px]">↓</span>
          </div>
        </div>
      ) : (
        /* ─────────────────── CASE SLIDES: WORK OVERLAY ─────────────────── */
        <div className="absolute inset-x-0 bottom-0 px-6 md:px-14 lg:px-20 pb-12 md:pb-16 lg:pb-20">
          <div className="flex items-end justify-between gap-10 flex-wrap">
            <div className="max-w-[1100px]">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/60 mb-3">
                Case {(index + 1).toString().padStart(2, "0")} · {c.sector}
              </p>
              <h2
                className="font-semibold tracking-[-0.035em] leading-[0.92] text-[var(--2pt-white)] [text-wrap:balance]"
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
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-semibold tracking-[-0.03em] text-[var(--2pt-green)] tabular-nums leading-none"
                    style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}
                  >
                    {heroMetric.value}
                  </span>
                  <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-white)]/65 max-w-[160px] leading-[1.35]">
                    {heroMetric.label}
                  </span>
                </div>
              ) : null}
              <Link
                href={`/work/${c.slug}`}
                className="group inline-flex items-center gap-3 px-5 h-11 rounded-full bg-[var(--2pt-white)] text-[var(--2pt-black)] hover:bg-[var(--2pt-green)] transition-colors duration-500"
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
        </div>
      )}
    </div>
  )
}
