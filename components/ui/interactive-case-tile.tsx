"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { PosterTile } from "@/components/ui/poster-tile"
import type { CaseStudy } from "@/lib/cases"

/**
 * InteractiveCaseTile — the work grid tile with interaction.
 *
 * Behaviours:
 *  • Scroll-reveal — fade + translate up as the tile enters the viewport.
 *  • 3D tilt — tracks cursor across the tile and transforms the inner
 *    content on the X/Y axes within a small range (±8deg). Resets with
 *    ease-out when the pointer leaves.
 *  • Reveal overlay — on hover, a gradient wipes up from the bottom
 *    carrying the case sector, year, and the first two services. A
 *    subtle green rule crosses the top edge.
 *  • Hover scale — the poster image zooms slowly (1 → 1.06).
 *
 * All motion disables for reduced-motion users; the tile then renders
 * as a plain static card.
 */

export function InteractiveCaseTile({
  case: c,
  index,
  size = "large",
}: {
  case: CaseStudy
  index: string
  size?: "large" | "small"
}) {
  const wrapRef = useRef<HTMLAnchorElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [motionOk, setMotionOk] = useState(true)

  useEffect(() => {
    if (typeof window === "undefined") return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setMotionOk(!reduce)
    if (reduce) {
      setVisible(true)
      return
    }
    const el = wrapRef.current
    if (!el) return
    // Reveal immediately if the tile is already within the viewport on mount
    // (e.g. above-the-fold on first paint). Otherwise, wait for it to scroll in.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setVisible(true)
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const aspect = size === "large" ? "5/4" : "4/5"

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!motionOk) return
    const el = innerRef.current
    const wrap = wrapRef.current
    if (!el || !wrap) return
    const r = wrap.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width // 0..1
    const y = (e.clientY - r.top) / r.height
    const rotY = (x - 0.5) * 10 // -5..5 deg
    const rotX = (0.5 - y) * 8 // -4..4
    el.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.01)`
  }

  const onLeave = () => {
    setHovered(false)
    const el = innerRef.current
    if (!el) return
    el.style.transform = "perspective(1200px) rotateX(0) rotateY(0) scale(1)"
  }

  return (
    <Link
      ref={wrapRef}
      href={`/work/${c.slug}`}
      className="group block"
      aria-label={`Open the ${c.client} case study`}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition:
          "opacity 1100ms cubic-bezier(0.22,1,0.36,1), transform 1100ms cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div
        ref={innerRef}
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: aspect,
          transformStyle: "preserve-3d",
          transition: "transform 600ms cubic-bezier(0.22,1,0.36,1)",
          willChange: "transform",
        }}
      >
        {/* Inner wrapper to apply scale separately from tilt */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            transform: hovered ? "scale(1.04)" : "scale(1.0)",
            transition: "transform 1400ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <PosterTile
            accent={c.accent}
            primitive={c.primitive}
            aspect={aspect}
            index={index}
            imageSrc={c.imageSrc}
            imageAlt={c.client}
            imagePosition={c.imagePosition}
          />
        </div>

        {/* Hover overlay */}
        <div
          aria-hidden
          className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0) 40%, rgba(10,10,10,0.55) 72%, rgba(10,10,10,0.88) 100%)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 600ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div
            style={{
              transform: hovered ? "translateY(0)" : "translateY(10px)",
              transition:
                "transform 700ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/55 mb-2">
              {c.year} · {c.services.slice(0, 2).join(" · ")}
            </div>
            <div className="text-[18px] md:text-[22px] font-medium tracking-[-0.02em] text-[var(--2pt-white)] leading-[1.15]">
              {c.title}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {c.metrics.slice(0, 3).map((m) => (
                <div
                  key={m.label}
                  className="inline-flex items-baseline gap-2 border border-[var(--2pt-white)]/25 px-3 py-1.5 bg-[var(--2pt-black)]/40 backdrop-blur-sm"
                >
                  <span className="text-[14px] font-medium tabular-nums text-[var(--2pt-white)]">
                    {m.value}
                  </span>
                  <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-white)]/60">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Green hover rule top */}
        <div
          aria-hidden
          className="absolute top-0 left-0 h-px bg-[var(--2pt-green)]"
          style={{
            width: hovered ? "100%" : "0%",
            transition: "width 700ms cubic-bezier(0.22,1,0.36,1)",
          }}
        />
      </div>

      {/* Caption below tile */}
      <div className={`mt-${size === "large" ? "6" : "5"} grid grid-cols-12 gap-4 items-baseline`}>
        <div className={size === "large" ? "col-span-8" : "col-span-9"}>
          <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-2">
            {c.sector}
          </p>
          <h3
            className={`${
              size === "large" ? "text-[22px] md:text-[28px]" : "text-[18px] md:text-[20px]"
            } font-medium tracking-[-0.02em] leading-[1.15] text-[var(--2pt-black)] [text-wrap:balance] group-hover:text-[var(--2pt-green)] transition-colors duration-500`}
          >
            {c.client}
            <span className="text-[var(--2pt-black)]/40 group-hover:text-[var(--2pt-black)]/55 transition-colors duration-500">
              {" "}
              — {c.title}
            </span>
          </h3>
        </div>
        <div className={`${size === "large" ? "col-span-4" : "col-span-3"} flex justify-end`}>
          <span className="text-[10px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-black)]/40">
            {c.year}
          </span>
        </div>
      </div>
    </Link>
  )
}
