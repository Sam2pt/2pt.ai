"use client"

import Link from "next/link"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { ContactCTA } from "@/components/ui/contact-cta"
import { TONES } from "@/lib/palette"
import { serviceTone } from "@/lib/work-tones"
import { useInView, useReducedMotion, useSectionProgress } from "./hooks"

const CHAPTERS = [
  { id: "cover", label: "Studio" },
  { id: "who", label: "Who we are" },
  { id: "rules", label: "Six rules" },
  { id: "offices", label: "Two offices" },
  { id: "record", label: "The record" },
  { id: "next", label: "Next" },
] as const

const MANIFESTO =
  "We are marketers, creatives and engineers in one studio. We take a brief all the way to in-market. Then we hand you the system. It stays yours."

const PRINCIPLES = [
  {
    title: "The system ships to the client.",
    body: "Every engagement ends in software you own. No subscription lock-in. No agency-of-record dependency.",
  },
  {
    title: "Strategy and craft on day one.",
    body: "Strategy, creative, media and engineering sit in one pod. No handoff between the thinking and the making.",
  },
  {
    title: "Plans hold. Tools change.",
    body: "The tools move every quarter. The way we work does not. We swap the tech underneath without rewriting the plan.",
  },
  {
    title: "Specific nouns. Fewer words.",
    body: "Plain English. Short sentences. If the client cannot repeat it back, we are not finished.",
  },
  {
    title: "Numbers over narrative.",
    body: "We report what moved the P&L. Then we check it against the bank statement.",
  },
  {
    title: "Marketing. Nothing else.",
    body: "From the brief to the shelf. That is the whole job, and we do all of it.",
  },
]

// Refined: only the cover carries a palette pair. Every other chapter is a
// neutral canvas with colour reduced to small accents.
const LIGHT = { bg: "#F5F3EF", ink: "#0A0A0A" }
const DARK = { bg: "#0B0B0D", ink: "#F4F1EC" }
const ACCENT = "#2433E0"
const ACCENT_SOFT = "#FFD1E8"

const CARD = { bg: "#FFFFFF", ink: "#0A0A0A" }

const T_COVER = TONES.oxbloodLilac
const T_WHO = DARK
const T_RULES = LIGHT
const T_CHIP = DARK
const T_RECORD = DARK
const T_NEXT = LIGHT
const alpha = (hex: string, a: number) =>
  `${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`

const OFFICES = [
  { city: "New York", short: "NYC", tz: "America/New_York", address: "447 Broadway, 2nd Floor, NY 10013", area: "SoHo", image: "/images/studio/nyc-taxi.jpg", position: "center 62%" },
  { city: "London", short: "LDN", tz: "Europe/London", address: "45 Fitzroy Street, W1T 6EB", area: "Fitzrovia", image: "/images/studio/london-buses.jpg", position: "center 55%" },
] as const

const SHIPPED_FOR = [
  "Mars",
  "Yamaha",
  "Fortnum & Mason",
  "Barker Beds",
  "Harken Sweets",
  "NCR",
  "Pedigree",
  "Dreamies",
  "Declaration Partners",
]

const RECORD = [
  { value: "2017", label: "Founded" },
  { value: "30", label: "People" },
  { value: "2", label: "Offices" },
  { value: "5", label: "Disciplines" },
]

// Hairline dividers for a 2-col (mobile) / 4-col (desktop) grid.
const RECORD_CELL = [
  "",
  "border-l pl-4 md:pl-8",
  "border-t md:border-t-0 md:border-l md:pl-8",
  "border-l border-t md:border-t-0 pl-4 md:pl-8",
]

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const span = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

export function StudioExperience() {
  return (
    <>
      <ProgressRail />
      {/* The cover pins while the manifesto slides up over it. */}
      <div className="relative">
        <Cover />
        <Manifesto />
      </div>
      <Principles />
      <Offices />
      <Hours />
      <Record />
      <Next />
    </>
  )
}

/* ───────────────────────── Progress rail ───────────────────────── */

function ProgressRail() {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(0)

  useEffect(() => {
    let raf = 0
    const measure = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
      const mid = window.innerHeight / 2
      let idx = 0
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= mid) idx = i
      })
      setActive(idx)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div aria-hidden className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none">
        <div
          className="h-full origin-left"
          style={{ transform: `scaleX(${progress})`, backgroundColor: ACCENT }}
        />
      </div>
      {/* Phones and tablets: a quiet chapter ticker, so the scroll still reads as rooms. */}
      <div
        aria-hidden
        className="lg:hidden fixed bottom-5 inset-x-0 z-50 flex justify-center pointer-events-none mix-blend-difference text-white"
      >
        <div className="flex items-center gap-3 text-[10px] font-mono tracking-[0.25em] uppercase">
          <span className="tabular-nums opacity-70">{String(active + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}</span>
          <span className="flex gap-1.5">
            {CHAPTERS.map((c, i) => (
              <span key={c.id} className={`block h-px transition-all duration-500 ${i === active ? "w-6 bg-white" : "w-2.5 bg-white/40"}`} />
            ))}
          </span>
          <span key={active} className="opacity-90 animate-[fadeIn_0.5s_ease-out]">{CHAPTERS[active].label}</span>
        </div>
      </div>
      <nav
        aria-label="Studio chapters"
        className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-3 mix-blend-difference text-white"
      >
        {CHAPTERS.map((c, i) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="group flex items-center justify-end gap-3 text-[10px] font-mono tracking-[0.25em] uppercase"
          >
            <span
              className={`transition-opacity duration-500 ${
                i === active ? "opacity-90" : "opacity-0 group-hover:opacity-60"
              }`}
            >
              {c.label}
            </span>
            <span
              className={`block h-px transition-all duration-500 ${
                i === active ? "w-8 bg-white" : "w-4 bg-white/40"
              }`}
            />
          </a>
        ))}
      </nav>
    </>
  )
}

function Eyebrow({ index, label, ink }: { index: string; label: string; ink: string }) {
  return (
    <p
      className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase"
      style={{ color: alpha(ink, 0.92) }}
    >
      <span className="w-1.5 h-1.5" style={{ backgroundColor: ink === LIGHT.ink ? ACCENT : ACCENT_SOFT }} />
      <span className="tabular-nums">{index}</span>
      <span style={{ color: alpha(ink, 0.4) }}>/</span>
      <span>{label}</span>
    </p>
  )
}

/* ───────────────────────── 01 Cover ───────────────────────── */

// Hard-edged composition around the cover type: bars cropped by the frame,
// a hairline grid, crop marks and the two office coordinates. No drift.
const COVER_BARS = [
  { tone: { bg: "#2E060D", ink: TONES.oxbloodLilac.ink }, style: { top: 0, left: 0, width: "clamp(28px, calc(9vw - 22px), 168px)", height: "44%" }, depth: 10, dir: [-1, -1] },
  { tone: { bg: TONES.oxbloodLilac.ink, ink: "#2E060D" }, style: { top: "44%", left: 0, width: "clamp(12px, calc(3vw - 8px), 56px)", height: "18%" }, depth: 16, dir: [-1, 0] },
  { tone: { bg: "#2E060D", ink: TONES.oxbloodLilac.ink }, style: { bottom: 0, right: 0, width: "clamp(32px, calc(12vw - 30px), 220px)", height: "38%" }, depth: -12, dir: [1, 1] },
  { tone: { bg: TONES.oxbloodLilac.ink, ink: "#2E060D" }, style: { top: 0, right: "clamp(32px, calc(12vw - 30px), 220px)", width: "clamp(12px, calc(3vw - 8px), 56px)", height: "26%" }, depth: -18, dir: [1, -1] },
] as const

function CoverComposition({ ink, lift, reduced }: { ink: string; lift: number; reduced: boolean }) {
  const hair = alpha(ink, 0.14)
  const mark = alpha(ink, 0.55)
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none">
      {/* 12-column hairline grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${hair} 1px, transparent 1px)`,
          backgroundSize: "calc(100% / 12) 100%",
        }}
      />
      <div className="absolute inset-x-0 top-[22%] h-px" style={{ backgroundColor: hair }} />
      <div className="absolute inset-x-0 bottom-[22%] h-px" style={{ backgroundColor: hair }} />

      {COVER_BARS.map((b, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            ...b.style,
            backgroundColor: b.tone.bg,
            transform: reduced
              ? undefined
              : `translate3d(calc(var(--px, 0) * ${b.depth}px + ${b.dir[0] * lift * 6}vw), calc(var(--py, 0) * ${b.depth}px + ${b.dir[1] * lift * 6}vh), 0)`,
            transition: "transform 900ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <span className="absolute left-0 right-0 bottom-0 h-[3px]" style={{ backgroundColor: b.tone.ink }} />
        </div>
      ))}

      {/* Crop marks framing the type */}
      {[
        "top-[22%] left-[8.33%] border-t border-l",
        "top-[22%] right-[8.33%] border-t border-r",
        "bottom-[22%] left-[8.33%] border-b border-l",
        "bottom-[22%] right-[8.33%] border-b border-r",
      ].map((c) => (
        <span key={c} className={`absolute w-5 h-5 md:w-7 md:h-7 -m-px ${c}`} style={{ borderColor: mark }} />
      ))}

      {/* Office coordinates */}
      <span
        className="hidden md:block absolute left-[8.33%] bottom-[calc(22%-28px)] text-[10px] font-mono tracking-[0.2em] uppercase"
        style={{ color: mark }}
      >
        NYC 40.7211° N 74.0009° W
      </span>
      <span
        className="hidden md:block absolute right-[8.33%] bottom-[calc(22%-28px)] text-[10px] font-mono tracking-[0.2em] uppercase"
        style={{ color: mark }}
      >
        LDN 51.5223° N 0.1399° W
      </span>
    </div>
  )
}

const DISCIPLINES = [
  { name: "Strategy", slug: "strategy" },
  { name: "Creative", slug: "creative" },
  { name: "Media & Performance", slug: "media" },
  { name: "Customer intelligence", slug: "customer-intelligence" },
  { name: "Technology", slug: "technology" },
]

function Cover() {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [lift, setLift] = useState(0)
  const coverRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 30)
    return () => window.clearTimeout(id)
  }, [])

  // As the manifesto slides over, the cover recedes slightly.
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const measure = () => {
      raf = 0
      setLift(clamp01(window.scrollY / window.innerHeight))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  // Pointer parallax for the bars. Written to CSS vars, no re-render.
  useEffect(() => {
    if (reduced) return
    const el = coverRef.current
    if (!el || !window.matchMedia("(pointer: fine)").matches) return
    let raf = 0
    let x = 0
    let y = 0
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / window.innerWidth) * 2 - 1
      y = (e.clientY / window.innerHeight) * 2 - 1
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          el.style.setProperty("--px", x.toFixed(3))
          el.style.setProperty("--py", y.toFixed(3))
        })
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  const rise = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  })

  const chips = DISCIPLINES.map((d) => (
    <li
      key={d.name}
      className="shrink-0 inline-flex items-center gap-2.5 px-4 md:px-5 py-2.5 md:py-3 border text-[11px] md:text-[12px] font-mono tracking-[0.2em] uppercase whitespace-nowrap"
      style={{ borderColor: alpha(T_COVER.ink, 0.28), color: alpha(T_COVER.ink, 0.9) }}
    >
      <span aria-hidden className="w-2 h-2" style={{ backgroundColor: serviceTone(d.slug).bg, outline: `1px solid ${alpha(T_COVER.ink, 0.35)}` }} />
      {d.name}
    </li>
  ))

  return (
    <section
      id="cover"
      ref={coverRef}
      className={`${reduced ? "relative" : "sticky top-0"} z-0 h-[100svh] min-h-[600px] overflow-hidden`}
      style={{ backgroundColor: T_COVER.bg, color: T_COVER.ink }}
    >
      <div className="absolute inset-0" style={{ opacity: mounted ? 1 - lift * 0.4 : 0, transition: "opacity 1400ms ease-out" }}>
        <CoverComposition ink={T_COVER.ink} lift={lift} reduced={reduced} />
      </div>

      <div
        className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12 pb-16"
        style={{
          transform: `scale(${1 - lift * 0.06})`,
          opacity: 1 - lift * 0.5,
        }}
      >
        <p style={{ ...rise(0), color: alpha(T_COVER.ink, 0.75) }} className="text-[10px] md:text-[11px] font-mono tracking-[0.3em] uppercase">
          The studio · New York + London · Since 2017
        </p>
        <h1
          className="mt-8 md:mt-10 font-semibold tracking-[-0.045em] leading-[0.9] [text-wrap:balance] max-w-[1400px]"
          style={{ fontSize: "clamp(46px, 9vw, 168px)", ...rise(120) }}
        >
          Marketing should be an&nbsp;asset.
          <span className="block" style={{ color: alpha(T_COVER.ink, 0.66) }}>Not an&nbsp;expense.</span>
        </h1>
        <p
          className="mt-8 md:mt-12 text-[16px] md:text-[20px] leading-[1.45] max-w-[560px] font-medium [text-wrap:balance]"
          style={{ ...rise(320), color: alpha(T_COVER.ink, 0.85) }}
        >
          So we build it like one. Strategy, creative, media and the software underneath, owned by the brands we work for.
        </p>
      </div>

      {/* Discipline marquee */}
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden py-4 md:py-6"
        style={{ ...rise(600), opacity: mounted ? 1 - lift * 1.5 : 0 }}
        aria-label="Five disciplines"
      >
        {reduced ? (
          <ul className="flex flex-wrap justify-center gap-2 px-6">{chips}</ul>
        ) : (
          <div className="studio-marquee flex w-max">
            <ul className="flex gap-2 md:gap-3 pr-2 md:pr-3">{chips}</ul>
            <ul aria-hidden className="flex gap-2 md:gap-3 pr-2 md:pr-3">{chips}</ul>
          </div>
        )}
      </div>

      <style>{`
        @keyframes studio-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .studio-marquee { animation: studio-marquee 38s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .studio-marquee { animation: none; } }
      `}</style>
    </section>
  )
}

/* ───────────────────────── 02 Manifesto ───────────────────────── */

function Manifesto() {
  const [ref, progress] = useSectionProgress<HTMLElement>()
  const reduced = useReducedMotion()
  const total = MANIFESTO.length
  // Letters light up across most of the pin, then hold before release.
  const lit = reduced ? total : Math.floor(span(progress, 0.05, 0.8) * total)
  const done = lit >= total

  let cursor = 0
  const words = MANIFESTO.split(" ")

  return (
    <section
      id="who"
      ref={ref}
      className="relative z-10"
      style={{ height: reduced ? "auto" : "210vh", backgroundColor: T_WHO.bg, color: T_WHO.ink }}
    >
      <div
        className={`${reduced ? "py-28" : "sticky top-0 h-[100svh]"} flex flex-col items-center justify-center text-center px-6 md:px-12`}
      >
        <Eyebrow index="02" label="Who we are" ink={T_WHO.ink} />
        <p
          aria-label={MANIFESTO}
          className="mt-10 md:mt-14 max-w-[1250px] font-semibold tracking-[-0.03em] leading-[1.08] [text-wrap:balance]"
          style={{ fontSize: "clamp(30px, 4.8vw, 84px)" }}
        >
          <span aria-hidden>
            {words.map((word, wi) => {
              const start = cursor
              cursor += word.length + 1
              return (
                <span key={wi}>
                  <span className="inline-block whitespace-nowrap">
                    {Array.from(word).map((ch, ci) => (
                      <span
                        key={ci}
                        style={{
                          color: start + ci < lit ? T_WHO.ink : alpha(T_WHO.ink, 0.16),
                          transition: "color 180ms linear",
                        }}
                      >
                        {ch}
                      </span>
                    ))}
                  </span>
                  {wi < words.length - 1 ? " " : null}
                </span>
              )
            })}
          </span>
        </p>
        <p
          className="mt-10 md:mt-14 text-[10px] md:text-[11px] font-mono tracking-[0.28em] uppercase transition-opacity duration-700"
          style={{ opacity: done ? 1 : 0, color: T_WHO.ink }}
        >
          Thirty people. Senior at every level.
        </p>
      </div>
    </section>
  )
}

/* ───────────────────────── 03 Principles ───────────────────────── */

function Principles() {
  const [ref, progress] = useSectionProgress<HTMLElement>()
  const reduced = useReducedMotion()
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)

  useIsoLayoutEffect(() => {
    if (reduced) return
    const measure = () => {
      const vp = viewportRef.current
      const track = trackRef.current
      if (!vp || !track) return
      const cs = getComputedStyle(vp)
      const inner = vp.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      setTravel(Math.max(0, track.scrollWidth - inner))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (viewportRef.current) ro.observe(viewportRef.current)
    if (trackRef.current) ro.observe(trackRef.current)
    return () => ro.disconnect()
  }, [reduced])

  if (reduced) {
    return (
      <section id="rules" className="px-6 md:px-12 lg:px-20 py-28 md:py-40" style={{ backgroundColor: T_RULES.bg, color: T_RULES.ink }}>
        <div className="max-w-[1400px] mx-auto">
          <Eyebrow index="03" label="Six rules we don't break" ink={T_RULES.ink} />
          <ol className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title}>
                <RuleCard index={i} title={p.title} body={p.body} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  // Phases: title rises to centre, lifts away; cards swing in flat; track pans.
  const tIn = easeOut(span(progress, 0, 0.14))
  const tOut = easeInOut(span(progress, 0.16, 0.3))
  const cardsIn = easeOut(span(progress, 0.18, 0.4))
  const pan = easeInOut(span(progress, 0.42, 0.97))

  const titleY = lerp(12, 0, tIn) + lerp(0, -34, tOut)
  const titleScale = lerp(1, 0.42, tOut)
  const titleOpacity = lerp(1, 0, span(progress, 0.24, 0.32))

  const cardsY = lerp(70, 6, cardsIn)
  const rotX = lerp(28, 0, cardsIn)
  const rotZ = lerp(-9, 0, cardsIn)
  const scale = lerp(0.86, 1, cardsIn)

  const active = Math.min(PRINCIPLES.length - 1, Math.round(pan * (PRINCIPLES.length - 1)))

  return (
    <section
      id="rules"
      ref={ref}
      className="relative z-10"
      style={{ height: "540vh", backgroundColor: T_RULES.bg, color: T_RULES.ink }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Rising title */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
          style={{
            transform: `translate3d(0, ${titleY}vh, 0) scale(${titleScale})`,
            opacity: titleOpacity,
          }}
        >
          <Eyebrow index="03" label="The rules" ink={T_RULES.ink} />
          <h2
            className="mt-6 font-semibold tracking-[-0.045em] leading-[0.9] [text-wrap:balance] max-w-[1200px]"
            style={{ fontSize: "clamp(48px, 9vw, 168px)" }}
          >
            Six rules we don&rsquo;t&nbsp;break.
          </h2>
        </div>

        {/* Small persistent label once the cards take over */}
        <div
          className="absolute top-24 md:top-28 inset-x-0 px-6 md:px-12 lg:px-20 flex items-center justify-between transition-opacity duration-500"
          style={{ opacity: cardsIn > 0.6 ? 1 : 0 }}
        >
          <Eyebrow index="03" label="The rules" ink={T_RULES.ink} />
          <span className="whitespace-nowrap text-[10px] font-mono tracking-[0.3em] uppercase tabular-nums" style={{ color: alpha(T_RULES.ink, 0.92) }}>
            {String(active + 1).padStart(2, "0")} / 06
          </span>
        </div>

        {/* Card track */}
        <div
          ref={viewportRef}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 md:px-12 lg:px-20"
          style={{ perspective: "1600px" }}
        >
          <div
            ref={trackRef}
            className="flex gap-4 md:gap-6 w-max"
            style={{
              transform: `translate3d(${-pan * travel}px, ${cardsY}vh, 0) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`,
              transformOrigin: "20% 50%",
              opacity: lerp(0, 1, span(progress, 0.18, 0.26)),
              willChange: "transform",
            }}
          >
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} className="w-[78vw] sm:w-[52vw] md:w-[38vw] lg:w-[30vw] max-w-[440px] shrink-0">
                <RuleCard index={i} title={p.title} body={p.body} tall />
              </div>
            ))}
          </div>
        </div>

        {/* Pan progress */}
        <div
          aria-hidden
          className="absolute bottom-8 md:bottom-10 inset-x-0 px-6 md:px-12 lg:px-20 transition-opacity duration-500"
          style={{ opacity: cardsIn > 0.6 ? 1 : 0 }}
        >
          <div className="h-[2px]" style={{ backgroundColor: alpha(T_RULES.ink, 0.18) }}>
            <div className="h-full origin-left" style={{ transform: `scaleX(${pan})`, backgroundColor: T_RULES.ink }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function RuleCard({ index, title, body, tall }: { index: number; title: string; body: string; tall?: boolean }) {
  const t = CARD
  return (
    <article
      className={`relative flex flex-col justify-between p-6 md:p-8 border border-black/10 ${tall ? "h-[min(62svh,560px)] min-h-[380px]" : "min-h-[320px]"}`}
      style={{ backgroundColor: t.bg, color: t.ink }}
    >
      <span aria-hidden className="absolute top-0 left-0 h-[3px] w-12" style={{ backgroundColor: ACCENT }} />
      <span
        className="font-medium tabular-nums tracking-[-0.05em] leading-[0.8]"
        style={{ fontSize: "clamp(56px, 6vw, 104px)", color: alpha(t.ink, 0.18) }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3
          className="font-semibold tracking-[-0.03em] leading-[1.0] [text-wrap:balance]"
          style={{ fontSize: "clamp(26px, 2.4vw, 40px)" }}
        >
          {title}
        </h3>
        <p className="mt-4 text-[15px] md:text-[16px] leading-[1.5] [text-wrap:pretty]">
          {body}
        </p>
      </div>
    </article>
  )
}

/* ───────────────────────── 04 Offices ───────────────────────── */

function tzOffsetHours(tz: string, at: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(at)
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value)
  const asUTC = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"))
  // Formatted parts drop seconds, so snap to the nearest quarter hour.
  return (Math.round((asUTC - at.getTime()) / 900000) * 15) / 60
}

function useNow(intervalMs = 1000) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

function Offices() {
  const [ref, progress] = useSectionProgress<HTMLElement>()
  const reduced = useReducedMotion()
  const now = useNow()
  // Portrait screens get their own geometry for the reveal (see below).
  const [vp, setVp] = useState({ w: 1440, h: 900 })
  useEffect(() => {
    const measure = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])
  const portrait = vp.h > vp.w

  const fmt = (tz: string) =>
    now
      ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz })
      : "··:··"

  const tiles = (
    <div className="grid grid-rows-2 md:grid-rows-1 md:grid-cols-2 h-full">
      {OFFICES.map((o) => {
        return (
          <article
            key={o.city}
            className="relative overflow-hidden flex flex-col justify-between px-6 pb-8 pt-24 md:px-12 md:pb-12 md:pt-28 lg:px-16 lg:pb-16 bg-[#0A0A0A] text-white"
          >
            {/* City icon photo behind the type, darkened toward the text. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={o.image}
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: o.position }}
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.35) 0%, rgba(10,10,10,0.15) 35%, rgba(10,10,10,0.82) 100%)" }}
            />
            <div className="relative flex items-center justify-between text-[10px] font-mono tracking-[0.3em] uppercase">
              <span>{o.area}</span>
              <span>Local time</span>
            </div>
            <div className="relative">
              <h2
                className="font-semibold tracking-[-0.045em] leading-[0.88] whitespace-nowrap"
                style={{ fontSize: "clamp(52px, 8vw, 150px)" }}
              >
                {o.city}.
              </h2>
              <p
                className="mt-3 font-medium tabular-nums tracking-[-0.03em] opacity-80"
                style={{ fontSize: "clamp(36px, 4.6vw, 84px)" }}
              >
                {fmt(o.tz)}
              </p>
              <p className="mt-4 text-[14px] md:text-[17px]">
                {o.address}
              </p>
            </div>
          </article>
        )
      })}
    </div>
  )

  if (reduced) {
    return (
      <section id="offices" style={{ backgroundColor: T_CHIP.bg }}>
        <div className="px-6 md:px-12 lg:px-20 pt-28 pb-10">
          <Eyebrow index="04" label="Two offices" ink={T_CHIP.ink} />
        </div>
        <div className="h-[100svh] min-h-[600px]">{tiles}</div>
      </section>
    )
  }

  // Phases: full green panel shrinks to a chip; the two cities open out from it.
  const shrink = easeInOut(span(progress, 0.04, 0.34))
  const open = easeInOut(span(progress, 0.42, 0.82))
  // Landscape: the chip is a wide bar and the cities open as a rectangle.
  // Portrait: a roomier chip, and the cities open through a square aperture
  // that grows to fill the screen, instead of a thin vertical slot.
  const panelInsetY = lerp(0, portrait ? 46 : 45.5, shrink)
  const panelInsetX = lerp(0, portrait ? 26 : 41, shrink)
  const labelScale = lerp(1, portrait ? 0.42 : 0.2, shrink)
  const side = lerp(0, Math.max(vp.w, vp.h), open)
  const tileClip = portrait
    ? `inset(${Math.max(0, (vp.h - side) / 2)}px ${Math.max(0, (vp.w - side) / 2)}px)`
    : `inset(${lerp(50, 0, open)}% ${lerp(50, 0, open)}% ${lerp(50, 0, open)}% ${lerp(50, 0, open)}%)`
  const chipOpacity = 1 - easeOut(span(progress, 0.8, 0.92))

  return (
    <section
      id="offices"
      ref={ref}
      className="relative z-10"
      style={{ height: "320vh", backgroundColor: T_RULES.bg }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Cities, opening from the centre */}
        <div
          className="absolute inset-0"
          style={{ clipPath: tileClip }}
        >
          {tiles}
        </div>

        {/* Title panel, shrinking to a chip that stays on top */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundColor: T_CHIP.bg,
            color: T_CHIP.ink,
            clipPath: `inset(${panelInsetY}% ${panelInsetX}% ${panelInsetY}% ${panelInsetX}%)`,
            opacity: chipOpacity,
          }}
        >
          <h2
            className="font-semibold tracking-[-0.045em] leading-[0.9] whitespace-nowrap"
            style={{ fontSize: "clamp(56px, 11vw, 200px)", transform: `scale(${labelScale})` }}
          >
            Two offices.
          </h2>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 04b Hours ───────────────────────── */

function Hours() {
  const now = useNow(30000)
  const [ref, seen] = useInView<HTMLDivElement>(0.3)

  // Studio hours 09:00–18:00 local in each office, plotted on a UTC day.
  const windows = OFFICES.map((o) => {
    const off = now ? tzOffsetHours(o.tz, now) : o.short === "NYC" ? -5 : 0
    return { ...o, start: 9 - off, end: 18 - off }
  })
  const nowUTC = now ? now.getUTCHours() + now.getUTCMinutes() / 60 : null
  const pct = (h: number) => `${(Math.min(24, Math.max(0, h)) / 24) * 100}%`

  return (
    <section className="relative z-10 bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] px-6 md:px-12 lg:px-20 py-24 md:py-36">
      <div ref={ref} className="max-w-[1400px] mx-auto">
        <h3
          className="font-semibold tracking-[-0.035em] leading-[1.0] [text-wrap:balance] max-w-[900px] mb-12 md:mb-16"
          style={{ fontSize: "clamp(32px, 4.4vw, 72px)" }}
        >
          14 hours of studio time.{" "}
          <span className="text-[var(--2pt-black)]/40">Every working day.</span>
        </h3>

        <div className="relative">
          {windows.map((w, i) => (
            <div key={w.short} className="flex items-center gap-4 py-2.5">
              <span className="w-10 shrink-0 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/55">
                {w.short}
              </span>
              <div className="relative flex-1 h-8 md:h-10 bg-[var(--2pt-black)]/[0.05]">
                <div
                  className="absolute inset-y-0 bg-[var(--2pt-black)] origin-left"
                  style={{
                    left: pct(w.start),
                    width: `calc(${pct(w.end)} - ${pct(w.start)})`,
                    transform: seen ? "scaleX(1)" : "scaleX(0)",
                    transition: `transform 1200ms cubic-bezier(0.16,1,0.3,1) ${i * 150}ms`,
                  }}
                />
              </div>
            </div>
          ))}

          {nowUTC !== null ? (
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-14 right-0">
              <div className="absolute -top-3 -bottom-3 w-px bg-[var(--2pt-black)]/50" style={{ left: pct(nowUTC) }}>
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/60 whitespace-nowrap">
                  Now
                </span>
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-3 ml-14 flex justify-between text-[9px] md:text-[10px] font-mono tabular-nums tracking-[0.2em] text-[var(--2pt-black)]/40">
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h}>
              {String(h).padStart(2, "0")}
              <span className="hidden sm:inline">:00</span>
            </span>
          ))}
        </div>
        <p className="mt-2 ml-14 text-[9px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/35">
          UTC. Studio hours 09:00 to 18:00 local.
        </p>
      </div>
    </section>
  )
}

/* ───────────────────────── 05 Record ───────────────────────── */

function Record() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3)
  const reveal = (i: number) => ({
    opacity: seen ? 1 : 0,
    transform: seen ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 1100ms cubic-bezier(0.16,1,0.3,1) ${i * 200}ms, transform 1100ms cubic-bezier(0.16,1,0.3,1) ${i * 200}ms`,
  })

  return (
    <section
      id="record"
      className="relative z-10 px-6 md:px-12 lg:px-20 py-28 md:py-40"
      style={{ backgroundColor: T_RECORD.bg, color: T_RECORD.ink, ["--rule" as string]: alpha(T_RECORD.ink, 0.2) }}
    >
      <div ref={ref} className="max-w-[1400px] mx-auto">
        <Eyebrow index="05" label="The record" ink={T_RECORD.ink} />

        <dl className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 border-t border-[var(--rule)]">
          {RECORD.map((r, i) => (
            <div
              key={r.label}
              className={`py-8 md:py-12 pr-4 border-[var(--rule)] ${RECORD_CELL[i]}`}
              style={reveal(i)}
            >
              <dd
                className="font-semibold tabular-nums tracking-[-0.04em] leading-[0.9]"
                style={{ fontSize: "clamp(52px, 7vw, 128px)" }}
              >
                {r.value}
              </dd>
              <dt className="mt-4 text-[10px] md:text-[11px] font-mono tracking-[0.28em] uppercase opacity-75">
                {r.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 border-t border-[var(--rule)] pt-12 md:pt-16">
          <div className="md:col-span-5" style={reveal(4)}>
            <a
              href="https://www.anthropic.com/partners"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-start gap-4"
            >
              <span
                aria-hidden
                className="mt-1 inline-flex items-center justify-center w-9 h-9 shrink-0 border border-current text-[16px] font-semibold"
              >
                A
              </span>
              <span>
                <span
                  className="block font-semibold tracking-[-0.025em] leading-[1.05] [text-wrap:balance]"
                  style={{ fontSize: "clamp(24px, 2.6vw, 40px)" }}
                >
                  Member of the Anthropic Claude Partner Network.
                </span>
                <span className="mt-3 inline-flex items-baseline gap-2 text-[10px] font-mono tracking-[0.28em] uppercase opacity-75 group-hover:opacity-100 transition-opacity duration-500">
                  anthropic.com/partners
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </span>
            </a>
          </div>

          <div className="md:col-span-7" style={reveal(5)}>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-75 mb-6">
              Shipped for
            </p>
            <ul className="flex flex-wrap gap-x-2 gap-y-1 font-medium tracking-[-0.02em] leading-[1.25]" style={{ fontSize: "clamp(22px, 2.4vw, 36px)" }}>
              {SHIPPED_FOR.map((c, i) => (
                <li key={c}>
                  {c}
                  <span className={i < SHIPPED_FOR.length - 1 ? "opacity-40" : ""}>.</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 06 Next ───────────────────────── */

function Next() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3)
  return (
    <section
      id="next"
      className="relative z-10 min-h-[100svh] flex items-center justify-center text-center px-6 md:px-12 py-28"
      style={{ backgroundColor: T_NEXT.bg, color: T_NEXT.ink }}
    >
      <div
        ref={ref}
        className="max-w-[1300px] mx-auto flex flex-col items-center"
        style={{
          opacity: seen ? 1 : 0,
          transform: seen ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 1100ms cubic-bezier(0.16,1,0.3,1), transform 1100ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <Eyebrow index="06" label="Next" ink={T_NEXT.ink} />
        <h2
          className="mt-8 md:mt-10 font-semibold tracking-[-0.045em] leading-[0.9] [text-wrap:balance]"
          style={{ fontSize: "clamp(52px, 10vw, 184px)" }}
        >
          Bring us the brief.
        </h2>
        <p className="mt-8 text-[17px] md:text-[22px] leading-[1.45] max-w-[560px] font-medium [text-wrap:balance]">
          Tell us what you are trying to get to market. We will tell you how we would do it.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <ContactCTA variant="dark" arrow="right">
            Start a conversation
          </ContactCTA>
          <Link
            href="/work"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.22em] uppercase border-b border-current pb-1"
          >
            See the work
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
