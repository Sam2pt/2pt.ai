"use client"

import { useEffect, useRef, useState } from "react"
import { TONES, type ToneName } from "@/lib/palette"

/**
 * MethodSection — the Critical Four.
 *
 * The one process every engagement runs through: Discover, Define,
 * Design, Deploy. Rendered editorial-style, not as a diagram: four
 * oversized numerals with a phase name, a one-line claim, and the
 * deliverables underneath. The section closes with a quiet flexibility
 * statement so the method reads as stable while the tools can change.
 *
 * Dark canvas so it reads as a continuation of the case stack above.
 */

const PHASES = [
  {
    index: "01",
    name: "Discover",
    tone: "chartreusePlum" as ToneName,
    duration: "Week 1-2",
    claim:
      "We audit the function, the stack and the market until we can draw the real picture.",
    deliverables: [
      "Function and stack audit",
      "Audience and competitor view",
      "Operating-model diagnosis",
    ],
  },
  {
    index: "02",
    name: "Define",
    tone: "skyBrick" as ToneName,
    duration: "Week 2-4",
    claim:
      "We write the brief, the measurement model and the build plan the CFO can read.",
    deliverables: [
      "Strategy and brief",
      "Measurement framework",
      "Prioritised build plan",
    ],
  },
  {
    index: "03",
    name: "Design",
    tone: "butterCobalt" as ToneName,
    duration: "Week 4-10",
    claim:
      "Creative, media, brand and the software. Built together by a mixed pod inside your stack.",
    deliverables: [
      "Creative, campaign and content",
      "Media plan and bidding systems",
      "Custom tooling and AI agents",
    ],
  },
  {
    index: "04",
    name: "Deploy",
    tone: "pinkForest" as ToneName,
    duration: "Week 10 + ongoing",
    claim:
      "We ship it live, run it with you, then hand it over. The system stays yours.",
    deliverables: [
      "Launch and handover",
      "Operate alongside your team",
      "Training, documentation, IP transfer",
    ],
  },
]

export function MethodSection() {
  return (
    <section
      id="method"
      aria-label="Method"
      className="relative bg-[var(--2pt-black)] text-[var(--2pt-white)] py-24 md:py-36"
    >
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-16">
        {/* Header */}
        <header className="mb-20 md:mb-28 max-w-[1300px]">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/60 mb-6 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            Method · The Critical Four
          </p>
          <h2
            className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-white)] [text-wrap:balance]"
            style={{ fontSize: "clamp(40px, 6.4vw, 108px)" }}
          >
            One process. From kick-off to{" "}
            <span className="text-[var(--2pt-green)]">shipped and owned.</span>
          </h2>
          <p className="mt-8 text-[17px] md:text-[20px] leading-[1.5] text-[var(--2pt-white)]/75 max-w-[760px]">
            Every engagement runs through the same four phases. Strategy and
            creative on day one. Technology built where it compounds. The
            system handed to you at the end.
          </p>
        </header>

        {/* Phases */}
        <div className="divide-y divide-[var(--2pt-white)]/10 border-t border-[var(--2pt-white)]/10">
          {PHASES.map((p, i) => (
            <PhaseRow key={p.index} phase={p} delay={i * 120} />
          ))}
        </div>

        {/* Plan + tech statement */}
        <div className="mt-24 md:mt-32 max-w-[1200px]">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/55 mb-5">
            Solid plans, flexible tech
          </p>
          <p
            className="font-medium tracking-[-0.02em] leading-[1.15] text-[var(--2pt-white)]/90 [text-wrap:balance]"
            style={{ fontSize: "clamp(28px, 3.6vw, 52px)" }}
          >
            Solid plans the leadership can commit to.{" "}
            <span className="text-[var(--2pt-green)]">
              Flexible tech that adapts underneath.
            </span>
          </p>
          <p className="mt-6 text-[15px] md:text-[17px] leading-[1.55] text-[var(--2pt-white)]/60 max-w-[700px]">
            The plan is the thing a CMO signs off and briefs the board on.
            The tech is what the studio swaps out when a better tool lands.
            The method stays stable, the stack bends to meet it. The work
            keeps shipping.
          </p>
        </div>
      </div>
    </section>
  )
}

function PhaseRow({
  phase,
  delay,
}: {
  phase: (typeof PHASES)[number]
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)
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
    <div
      ref={ref}
      className="group grid grid-cols-12 gap-6 md:gap-10 py-10 md:py-16 items-start hover:bg-[var(--2pt-white)]/[0.02] transition-colors duration-500 px-0 md:px-2"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 1000ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 1000ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {/* Phase tile, one two-tone pair per phase */}
      <div className="col-span-3 md:col-span-2">
        <span
          className="flex items-end justify-start w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 p-2.5 md:p-3.5 font-semibold tracking-[-0.04em] leading-none tabular-nums transition-transform duration-700 group-hover:-rotate-3"
          style={{
            backgroundColor: TONES[phase.tone].bg,
            color: TONES[phase.tone].ink,
            fontSize: "clamp(24px, 3.2vw, 52px)",
          }}
        >
          {phase.index}
        </span>
      </div>

      {/* Phase name + claim */}
      <div className="col-span-9 md:col-span-10 lg:col-span-5">
        <div className="flex items-baseline gap-4 mb-3">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/45">
            Phase
          </span>
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/40">
            {phase.duration}
          </span>
        </div>
        <h3
          className="font-semibold tracking-[-0.025em] leading-[0.95] text-[var(--2pt-white)]"
          style={{ fontSize: "clamp(36px, 5vw, 80px)" }}
        >
          {phase.name}.
        </h3>
        <p className="mt-5 text-[16px] md:text-[19px] leading-[1.5] text-[var(--2pt-white)]/75 max-w-[560px] [text-wrap:pretty]">
          {phase.claim}
        </p>
      </div>

      {/* Deliverables */}
      <div className="col-span-12 md:col-start-3 md:col-span-10 lg:col-start-auto lg:col-span-5">
        <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/45 mb-5">
          Deliverables
        </p>
        <ul className="space-y-3">
          {phase.deliverables.map((d) => (
            <li
              key={d}
              className="flex gap-4 text-[15px] md:text-[17px] text-[var(--2pt-white)]/85 leading-[1.45]"
            >
              <span className="mt-[0.7em] h-px w-4 bg-[var(--2pt-white)]/30 shrink-0" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
