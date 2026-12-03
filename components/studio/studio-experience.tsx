"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ContactCTA } from "@/components/ui/contact-cta"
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

const OFFICES = [
  { city: "New York", short: "NYC", tz: "America/New_York", address: "447 Broadway, NY 10013", area: "SoHo" },
  { city: "London", short: "LDN", tz: "Europe/London", address: "45 Fitzroy Street, W1D 3BW", area: "Fitzrovia" },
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
  { value: "6", label: "Disciplines" },
]

// Hairline dividers for a 2-col (mobile) / 4-col (desktop) grid.
const RECORD_CELL = [
  "",
  "border-l pl-4 md:pl-8",
  "border-t md:border-t-0 md:border-l md:pl-8",
  "border-l border-t md:border-t-0 pl-4 md:pl-8",
]

export function StudioExperience() {
  return (
    <>
      <ProgressRail />
      <Cover />
      <Manifesto />
      <Principles />
      <Offices />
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
          className="h-full bg-[var(--2pt-green)] origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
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

function Eyebrow({ index, label, dark }: { index: string; label: string; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase ${
        dark ? "text-[var(--2pt-white)]/55" : "text-[var(--2pt-black)]/55"
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
      <span className="tabular-nums">{index}</span>
      <span className={dark ? "text-[var(--2pt-white)]/25" : "text-[var(--2pt-black)]/25"}>/</span>
      <span>{label}</span>
    </p>
  )
}

/* ───────────────────────── 01 Cover ───────────────────────── */

function Cover() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const rise = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  })

  return (
    <section
      id="cover"
      className="relative min-h-[100svh] bg-[var(--2pt-black)] text-[var(--2pt-white)] flex flex-col justify-end px-6 md:px-12 lg:px-20 pt-32 pb-14 md:pb-20"
    >
      {/* Measured grid. Quiet structure behind the type. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "calc(100% / 12) 120px",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 85% 85%, rgba(74,222,128,0.16) 0%, transparent 65%)",
        }}
      />

      <div className="relative max-w-[1500px] w-full mx-auto">
        <div style={rise(0)}>
          <Eyebrow index="01" label="Studio" dark />
        </div>
        <h1
          className="mt-8 md:mt-10 font-semibold tracking-[-0.035em] leading-[0.92] [text-wrap:balance] max-w-[1300px]"
          style={{ fontSize: "clamp(44px, 8vw, 148px)", ...rise(120) }}
        >
          Marketing should be{" "}
          <span className="text-[var(--2pt-green)]">an&nbsp;asset.</span>{" "}
          <span className="block text-[var(--2pt-white)]/45">Not an&nbsp;expense.</span>
        </h1>
        <div
          className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          style={rise(320)}
        >
          <p className="text-[17px] md:text-[22px] leading-[1.45] text-[var(--2pt-white)]/75 max-w-[560px] font-medium [text-wrap:balance]">
            So we build it like one. Strategy, creative, media and the software underneath, owned by the brands we work for. New&nbsp;York and London since 2017.
          </p>
          <a
            href="#who"
            className="group inline-flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/60 hover:text-[var(--2pt-white)] transition-colors duration-500 whitespace-nowrap self-start md:self-auto"
          >
            Scroll to meet us
            <span className="relative block w-px h-10 bg-[var(--2pt-white)]/20 overflow-hidden">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-[var(--2pt-green)] studio-scroll-cue" />
            </span>
          </a>
        </div>
      </div>
      <style>{`
        @keyframes studio-scroll-cue { 0% { transform: translateY(-100%) } 100% { transform: translateY(200%) } }
        .studio-scroll-cue { animation: studio-scroll-cue 1.8s cubic-bezier(0.16,1,0.3,1) infinite; }
        @media (prefers-reduced-motion: reduce) { .studio-scroll-cue { animation: none; } }
      `}</style>
    </section>
  )
}

/* ───────────────────────── 02 Manifesto ───────────────────────── */

function Manifesto() {
  const [ref, progress] = useSectionProgress<HTMLElement>()
  const reduced = useReducedMotion()
  const words = MANIFESTO.split(" ")
  // Finish revealing a little before the section releases.
  const lit = reduced ? words.length : Math.floor(Math.min(1, progress / 0.8) * words.length)

  return (
    <section
      id="who"
      ref={ref}
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]"
      style={{ height: reduced ? "auto" : "260vh" }}
    >
      <div className={`${reduced ? "" : "sticky top-0 h-[100svh]"} flex flex-col justify-center px-6 md:px-12 lg:px-20 py-28`}>
        <div className="max-w-[1400px] w-full mx-auto">
          <Eyebrow index="02" label="Who we are" />
          <p
            className="mt-10 md:mt-14 font-semibold tracking-[-0.03em] leading-[1.05] [text-wrap:balance]"
            style={{ fontSize: "clamp(32px, 5.4vw, 96px)" }}
          >
            {words.map((w, i) => (
              <span
                key={i}
                className="transition-colors duration-500"
                style={{
                  color: i < lit ? "var(--2pt-black)" : "rgba(5,5,5,0.12)",
                }}
              >
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
          <p
            className="mt-10 md:mt-14 text-[10px] md:text-[11px] font-mono tracking-[0.28em] uppercase text-[var(--2pt-black)]/50 transition-opacity duration-1000"
            style={{ opacity: lit >= words.length ? 1 : 0 }}
          >
            Thirty-odd people. Senior at every level.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 03 Principles ───────────────────────── */

function Principles() {
  const [ref, progress] = useSectionProgress<HTMLElement>()
  const reduced = useReducedMotion()
  const n = PRINCIPLES.length
  const active = Math.min(n - 1, Math.floor(progress * n))

  if (reduced) {
    return (
      <section id="rules" className="bg-[var(--2pt-black)] text-[var(--2pt-white)] px-6 md:px-12 lg:px-20 py-28 md:py-40">
        <div className="max-w-[1400px] mx-auto">
          <Eyebrow index="03" label="Six rules we don't break" dark />
          <ol className="mt-14 space-y-16">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="border-t border-[var(--2pt-white)]/12 pt-8">
                <span className="text-[11px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-green)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-semibold tracking-[-0.03em] leading-[1.0]" style={{ fontSize: "clamp(30px, 4.4vw, 72px)" }}>
                  {p.title}
                </h3>
                <p className="mt-5 text-[17px] md:text-[20px] leading-[1.5] text-[var(--2pt-white)]/70 max-w-[620px]">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section
      id="rules"
      ref={ref}
      className="relative bg-[var(--2pt-black)] text-[var(--2pt-white)]"
      style={{ height: `${n * 85 + 40}vh` }}
    >
      <div className="sticky top-0 h-[100svh] flex flex-col px-6 md:px-12 lg:px-20 pt-24 md:pt-28 pb-10 md:pb-14">
        <div className="max-w-[1400px] w-full mx-auto flex-1 flex flex-col">
          <Eyebrow index="03" label="Six rules we don't break" dark />

          <div className="relative flex-1 mt-8">
            {PRINCIPLES.map((p, i) => {
              const state = i === active ? "on" : i < active ? "past" : "next"
              return (
                <article
                  key={p.title}
                  aria-hidden={state !== "on"}
                  className="absolute inset-0 flex flex-col justify-center"
                  style={{
                    opacity: state === "on" ? 1 : 0,
                    transform:
                      state === "on" ? "translateY(0)" : state === "past" ? "translateY(-24px)" : "translateY(24px)",
                    transition:
                      "opacity 800ms cubic-bezier(0.16,1,0.3,1), transform 800ms cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  <span
                    aria-hidden
                    className="font-semibold tabular-nums tracking-[-0.04em] leading-[0.8] text-[var(--2pt-green)]"
                    style={{ fontSize: "clamp(72px, 14vw, 240px)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="mt-6 md:mt-10 font-semibold tracking-[-0.035em] leading-[0.98] [text-wrap:balance] max-w-[1200px]"
                    style={{ fontSize: "clamp(34px, 6vw, 104px)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-6 md:mt-8 text-[17px] md:text-[22px] leading-[1.45] text-[var(--2pt-white)]/70 max-w-[640px] [text-wrap:pretty]">
                    {p.body}
                  </p>
                </article>
              )
            })}
          </div>

          {/* Segment progress */}
          <div className="mt-6 grid grid-cols-6 gap-2" aria-hidden>
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} className="h-[2px] bg-[var(--2pt-white)]/12 overflow-hidden">
                <div
                  className="h-full bg-[var(--2pt-green)] origin-left transition-transform duration-500"
                  style={{
                    transform: `scaleX(${i < active ? 1 : i === active ? Math.min(1, progress * n - i) : 0})`,
                  }}
                />
              </div>
            ))}
          </div>
          <p className="mt-4 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/40 tabular-nums">
            Rule {String(active + 1).padStart(2, "0")} of 06
          </p>
        </div>
      </div>
    </section>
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
  const now = useNow()
  const [ref, seen] = useInView<HTMLDivElement>(0.3)

  const fmt = (tz: string) =>
    now
      ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz })
      : "··:··"

  // Studio hours 09:00–18:00 local in each office, plotted on a UTC day.
  const windows = OFFICES.map((o) => {
    const off = now ? tzOffsetHours(o.tz, now) : o.short === "NYC" ? -5 : 0
    return { ...o, start: 9 - off, end: 18 - off }
  })
  const overlap = Math.max(0, Math.min(...windows.map((w) => w.end)) - Math.max(...windows.map((w) => w.start)))
  const coverage = Math.max(...windows.map((w) => w.end)) - Math.min(...windows.map((w) => w.start))
  const nowUTC = now ? now.getUTCHours() + now.getUTCMinutes() / 60 : null
  const pct = (h: number) => `${(Math.min(24, Math.max(0, h)) / 24) * 100}%`

  return (
    <section
      id="offices"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] px-6 md:px-12 lg:px-20 py-28 md:py-40"
    >
      <div className="max-w-[1400px] mx-auto">
        <Eyebrow index="04" label="Two offices" />

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 border-t border-[var(--2pt-black)]/12">
          {OFFICES.map((o, i) => (
            <article
              key={o.city}
              className={`py-10 md:py-14 ${i === 0 ? "md:pr-12 md:border-r border-[var(--2pt-black)]/12" : "md:pl-12 border-t md:border-t-0 border-[var(--2pt-black)]/12"}`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/50">
                <span>{o.area}</span>
                <span className="flex items-center gap-2 text-[var(--2pt-black)]/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
                  Local time
                </span>
              </div>
              <h2
                className="mt-6 font-semibold tracking-[-0.035em] leading-[0.9] whitespace-nowrap"
                style={{ fontSize: "clamp(48px, 7.4vw, 140px)" }}
              >
                {o.city}.
              </h2>
              <p
                className="mt-4 font-medium tabular-nums tracking-[-0.03em] text-[var(--2pt-black)]/35"
                style={{ fontSize: "clamp(40px, 5vw, 88px)" }}
              >
                {fmt(o.tz)}
              </p>
              <p className="mt-6 text-[15px] md:text-[17px] leading-[1.5] text-[var(--2pt-black)]/70">{o.address}</p>
            </article>
          ))}
        </div>

        {/* One working day, two cities */}
        <div ref={ref} className="mt-16 md:mt-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <h3
              className="font-semibold tracking-[-0.03em] leading-[1.0] [text-wrap:balance] max-w-[760px]"
              style={{ fontSize: "clamp(28px, 3.6vw, 56px)" }}
            >
              {coverage} hours of studio time.{" "}
              <span className="text-[var(--2pt-black)]/40">Every working day.</span>
            </h3>
            <p className="text-[10px] font-mono tracking-[0.28em] uppercase text-[var(--2pt-black)]/50">
              {overlap}h where both offices are in
            </p>
          </div>

          <div className="relative">
            {windows.map((w) => (
              <div key={w.short} className="flex items-center gap-4 py-2.5">
                <span className="w-10 shrink-0 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/55">
                  {w.short}
                </span>
                <div className="relative flex-1 h-8 md:h-10 bg-[var(--2pt-black)]/[0.04]">
                  <div
                    className="absolute inset-y-0 bg-[var(--2pt-black)] origin-left"
                    style={{
                      left: pct(w.start),
                      width: `calc(${pct(w.end)} - ${pct(w.start)})`,
                      transform: seen ? "scaleX(1)" : "scaleX(0)",
                      transition: "transform 1200ms cubic-bezier(0.16,1,0.3,1)",
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Overlap band + now marker share the track area */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-14 right-0">
              <div
                className="absolute top-2.5 bottom-2.5 bg-[var(--2pt-green)] transition-opacity duration-1000 delay-700"
                style={{
                  left: pct(Math.max(...windows.map((w) => w.start))),
                  width: `${(overlap / 24) * 100}%`,
                  opacity: seen ? 1 : 0,
                }}
              />
              {nowUTC !== null ? (
                <div className="absolute -top-3 -bottom-3 w-px bg-[var(--2pt-green)]" style={{ left: pct(nowUTC) }}>
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/60 whitespace-nowrap">
                    Now
                  </span>
                </div>
              ) : null}
            </div>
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
      className="relative bg-[var(--2pt-black)] text-[var(--2pt-white)] px-6 md:px-12 lg:px-20 py-28 md:py-40"
    >
      <div ref={ref} className="max-w-[1400px] mx-auto">
        <Eyebrow index="05" label="The record" dark />

        <dl className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 border-t border-[var(--2pt-white)]/12">
          {RECORD.map((r, i) => (
            <div
              key={r.label}
              className={`py-8 md:py-12 pr-4 border-[var(--2pt-white)]/12 ${RECORD_CELL[i]}`}
              style={reveal(i)}
            >
              <dd
                className="font-semibold tabular-nums tracking-[-0.04em] leading-[0.9]"
                style={{ fontSize: "clamp(52px, 7vw, 128px)" }}
              >
                {r.value}
              </dd>
              <dt className="mt-4 text-[10px] md:text-[11px] font-mono tracking-[0.28em] uppercase text-[var(--2pt-white)]/50">
                {r.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 border-t border-[var(--2pt-white)]/12 pt-12 md:pt-16">
          <div className="md:col-span-5" style={reveal(4)}>
            <a
              href="https://www.anthropic.com/partners"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-start gap-4"
            >
              <span
                aria-hidden
                className="mt-1 inline-flex items-center justify-center w-9 h-9 shrink-0 border border-[var(--2pt-white)]/40 text-[16px] font-semibold"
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
                <span className="mt-3 inline-flex items-baseline gap-2 text-[10px] font-mono tracking-[0.28em] uppercase text-[var(--2pt-white)]/50 group-hover:text-[var(--2pt-white)] transition-colors duration-500">
                  anthropic.com/partners
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </span>
            </a>
          </div>

          <div className="md:col-span-7" style={reveal(5)}>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/50 mb-6">
              Shipped for
            </p>
            <ul className="flex flex-wrap gap-x-2 gap-y-1 font-medium tracking-[-0.02em] leading-[1.25]" style={{ fontSize: "clamp(22px, 2.4vw, 36px)" }}>
              {SHIPPED_FOR.map((c, i) => (
                <li key={c} className="text-[var(--2pt-white)]/85">
                  {c}
                  {i < SHIPPED_FOR.length - 1 ? <span className="text-[var(--2pt-white)]/25">.</span> : <span className="text-[var(--2pt-green)]">.</span>}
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
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] px-6 md:px-12 lg:px-20 py-28 md:py-44"
    >
      <div
        ref={ref}
        className="max-w-[1400px] mx-auto"
        style={{
          opacity: seen ? 1 : 0,
          transform: seen ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1100ms cubic-bezier(0.16,1,0.3,1), transform 1100ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <Eyebrow index="06" label="Next" />
        <h2
          className="mt-10 md:mt-14 font-semibold tracking-[-0.035em] leading-[0.92] [text-wrap:balance]"
          style={{ fontSize: "clamp(48px, 9vw, 160px)" }}
        >
          Bring us the <span className="text-[var(--2pt-green)]">brief.</span>
        </h2>
        <p className="mt-8 text-[17px] md:text-[22px] leading-[1.45] text-[var(--2pt-black)]/65 max-w-[560px] font-medium">
          Tell us what you are trying to get to market. We will tell you how we would do it.
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <ContactCTA variant="dark" arrow="right">
            Start a conversation
          </ContactCTA>
          <Link
            href="/work"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1 transition-colors duration-500"
          >
            See the work
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
