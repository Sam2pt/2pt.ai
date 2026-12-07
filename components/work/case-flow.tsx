import type { CaseStudy } from "@/lib/cases"
import type { Tone } from "@/lib/palette"

/**
 * Animated system diagram: several sources stream into one target.
 * Desktop draws curved feeds with pulses travelling along them (SVG, no JS);
 * mobile stacks the same thing vertically. Pulses are hidden for reduced motion.
 */
export function CaseFlow({ flow, tone }: { flow: NonNullable<CaseStudy["flow"]>; tone: Tone }) {
  const n = flow.sources.length
  const W = 1000
  const H = 420
  const srcX = 250
  const tgtX = 700
  const ys = flow.sources.map((_, i) => (H / (n + 1)) * (i + 1))
  const path = (y: number) => `M ${srcX} ${y} C ${srcX + 200} ${y}, ${tgtX - 200} ${H / 2}, ${tgtX} ${H / 2}`

  return (
    <section aria-label={flow.kicker} className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-28">
      <div className="border-t border-[var(--2pt-black)]/10 pt-12 md:pt-16">
        <p className="flex items-center gap-2 mb-5 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
          <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
          {flow.kicker}
        </p>
        <h2 className="max-w-[900px] text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-[var(--2pt-black)] [text-wrap:balance]">
          {flow.title}
        </h2>

        {/* Desktop: sources feed one target */}
        <div className="relative hidden md:block mt-12 md:mt-16 rounded-sm bg-[var(--2pt-black)] overflow-hidden" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full">
            {ys.map((y, i) => (
              <g key={i}>
                <path d={path(y)} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
                <path d={path(y)} fill="none" stroke={tone.bg} strokeWidth="1.5" strokeDasharray="4 14" className="case-flow-dash" style={{ animationDelay: `${-i * 0.35}s` }} />
                <circle r="4" fill={tone.bg} className="case-flow-pulse">
                  <animateMotion dur="2.8s" repeatCount="indefinite" begin={`${i * 0.45}s`} path={path(y)} />
                </circle>
              </g>
            ))}
          </svg>
          {flow.sources.map((s, i) => (
            <div
              key={s}
              className="absolute -translate-y-1/2 flex items-center justify-end"
              style={{ top: `${(ys[i] / H) * 100}%`, left: "3%", width: `${(srcX / W) * 100 - 4}%` }}
            >
              <span className="px-3 py-1.5 border border-white/20 text-white/85 text-[12px] lg:text-[13px] font-mono tracking-[0.08em] whitespace-nowrap bg-[var(--2pt-black)]">
                {s}
              </span>
            </div>
          ))}
          <div
            className="absolute -translate-y-1/2 flex flex-col justify-center px-6 lg:px-8"
            style={{ top: "50%", left: `${(tgtX / W) * 100}%`, right: "4%", height: "44%", backgroundColor: tone.bg, color: tone.ink }}
          >
            {flow.targetNote ? (
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase opacity-70 mb-2">{flow.targetNote}</span>
            ) : null}
            <span className="font-medium tracking-[-0.03em] leading-[1.0]" style={{ fontSize: "clamp(24px, 3vw, 44px)" }}>
              {flow.target}
            </span>
          </div>
        </div>

        {/* Mobile: the same, stacked */}
        <div className="md:hidden mt-10 bg-[var(--2pt-black)] p-6">
          <ul className="grid grid-cols-2 gap-2">
            {flow.sources.map((s) => (
              <li key={s} className="px-3 py-2 border border-white/20 text-white/85 text-[12px] font-mono tracking-[0.06em] text-center">
                {s}
              </li>
            ))}
          </ul>
          <div aria-hidden className="mx-auto my-4 h-10 w-px case-flow-vertical" style={{ backgroundImage: `linear-gradient(${tone.bg} 50%, transparent 50%)` }} />
          <div className="px-5 py-6" style={{ backgroundColor: tone.bg, color: tone.ink }}>
            {flow.targetNote ? <p className="text-[10px] font-mono tracking-[0.25em] uppercase opacity-70 mb-2">{flow.targetNote}</p> : null}
            <p className="text-[28px] font-medium tracking-[-0.03em] leading-none">{flow.target}</p>
          </div>
        </div>

        <p className="mt-6 max-w-[720px] text-[15px] md:text-[17px] leading-[1.6] text-[var(--2pt-black)]/65 [text-wrap:pretty]">{flow.caption}</p>
      </div>
    </section>
  )
}
