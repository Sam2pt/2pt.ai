"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { FEATURED_CASES } from "@/lib/cases"

/**
 * WorkPreview — asymmetric case reel for the homepage.
 *
 * Replaces the 3-column grid with a magazine-style asymmetric layout:
 * big featured tile left, two staggered tiles right, varying aspects.
 * Reads less "Squarespace template" and more "editorial spread."
 */

export function WorkPreview() {
  const cases = FEATURED_CASES.slice(0, 5)

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-24 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1700px] mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20 max-w-[1500px]">
          <div>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-6">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)] mr-3 translate-y-[-1px]" />
              Selected work
            </p>
            <h2
              className="font-medium tracking-[-0.025em] leading-[1.02] text-[var(--2pt-black)] [text-wrap:balance]"
              style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
            >
              Campaigns, systems, launches.{" "}
              <span className="text-[var(--2pt-black)]/55">
                Built, shipped, handed over.
              </span>
            </h2>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1 whitespace-nowrap self-start md:self-auto"
          >
            All work ({FEATURED_CASES.length.toString().padStart(2, "0")})
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </header>

        {/* Asymmetric grid: 12-col grid with manual column spans + aspect
            variation so the eye moves around rather than scanning a table. */}
        <div className="grid grid-cols-12 gap-5 md:gap-8">
          {cases[0] ? (
            <AsymReelTile case={cases[0]} index="01" span="md:col-span-7" aspect="4/3" />
          ) : null}
          {cases[1] ? (
            <AsymReelTile case={cases[1]} index="02" span="md:col-span-5" aspect="3/4" />
          ) : null}
          {cases[2] ? (
            <AsymReelTile case={cases[2]} index="03" span="md:col-span-4" aspect="4/5" />
          ) : null}
          {cases[3] ? (
            <AsymReelTile case={cases[3]} index="04" span="md:col-span-5" aspect="1/1" />
          ) : null}
          {cases[4] ? (
            <AsymReelTile case={cases[4]} index="05" span="md:col-span-3" aspect="3/4" />
          ) : null}
        </div>
      </div>
    </section>
  )
}

function AsymReelTile({
  case: c,
  index,
  span,
  aspect,
}: {
  case: (typeof FEATURED_CASES)[number]
  index: string
  span: string
  aspect: "4/3" | "3/4" | "4/5" | "1/1" | "16/9"
}) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLAnchorElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Link
      ref={ref}
      href={`/work/${c.slug}`}
      className={`col-span-12 ${span} group block relative overflow-hidden`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        aspectRatio: aspect,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition:
          "opacity 1100ms cubic-bezier(0.22,1,0.36,1), transform 1100ms cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      {c.imageSrc ? (
        <Image
          src={c.imageSrc}
          alt={c.client}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <div className="absolute inset-0 bg-[var(--2pt-black)]/80" />
      )}

      {/* Overlay */}
      <div
        aria-hidden
        className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-[var(--2pt-white)]"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0) 40%, rgba(10,10,10,0.5) 70%, rgba(10,10,10,0.9) 100%)",
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <span className="text-[10px] font-mono tabular-nums tracking-[0.25em] uppercase text-[var(--2pt-white)]/60">
            {index} · {c.year}
          </span>
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-white)]/60 text-right">
            {c.sector}
          </span>
        </div>
        <h3 className="text-[22px] md:text-[28px] font-medium tracking-[-0.02em] leading-[1.08] [text-wrap:balance]">
          {c.client}
        </h3>
        <p
          className="mt-2 text-[14px] md:text-[16px] text-[var(--2pt-white)]/85 leading-[1.4] max-w-[560px]"
          style={{
            opacity: hovered ? 1 : 0.9,
            transition: "opacity 600ms",
          }}
        >
          {c.title}
        </p>

        {/* Metric reveal on hover */}
        <div
          className="mt-4 flex flex-wrap gap-2.5 overflow-hidden"
          style={{
            maxHeight: hovered ? "80px" : "0px",
            opacity: hovered ? 1 : 0,
            transition:
              "max-height 700ms cubic-bezier(0.22,1,0.36,1), opacity 500ms",
          }}
        >
          {c.metrics.slice(0, 3).map((m) => (
            <div
              key={m.label}
              className="inline-flex items-baseline gap-1.5 border border-[var(--2pt-white)]/30 px-2.5 py-1 bg-[var(--2pt-black)]/40 backdrop-blur-sm"
            >
              <span className="text-[12px] font-medium tabular-nums">
                {m.value}
              </span>
              <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-white)]/65">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hover rule */}
      <div
        aria-hidden
        className="absolute top-0 left-0 h-[2px] bg-[var(--2pt-green)]"
        style={{
          width: hovered ? "100%" : "0%",
          transition: "width 700ms cubic-bezier(0.22,1,0.36,1)",
        }}
      />
    </Link>
  )
}
