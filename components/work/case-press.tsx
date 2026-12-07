import type { CaseStudy } from "@/lib/cases"
import type { Tone } from "@/lib/palette"

/** Slow marquee of the outlets that covered the work. Names only, no logos. */
export function CasePress({ press, tone }: { press: NonNullable<CaseStudy["press"]>; tone: Tone }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {press.outlets.map((o) => (
        <li key={o} className="flex items-center">
          <span
            className="px-6 md:px-10 font-medium tracking-[-0.03em] whitespace-nowrap text-[var(--2pt-black)]"
            style={{ fontSize: "clamp(32px, 4.6vw, 72px)" }}
          >
            {o}
          </span>
          <span aria-hidden className="w-2.5 h-2.5 shrink-0" style={{ backgroundColor: tone.bg }} />
        </li>
      ))}
    </ul>
  )
  return (
    <section aria-label={press.label} className="pb-20 md:pb-28">
      <p className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 flex items-center gap-2 mb-8 md:mb-10 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
        <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
        {press.label}
      </p>
      <div className="relative overflow-hidden border-y border-[var(--2pt-black)]/10 py-8 md:py-12 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  )
}
