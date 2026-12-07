import Image from "next/image"
import type { CaseStudy } from "@/lib/cases"
import type { Tone } from "@/lib/palette"

/** Full-bleed cinematic band: one strong image, a slow drift, a big line over it. */
export function CaseSpotlight({ spotlight: s, tone }: { spotlight: NonNullable<CaseStudy["spotlight"]>; tone: Tone }) {
  return (
    <section
      aria-label={s.kicker}
      className="relative mt-16 md:mt-24 h-[72vh] min-h-[460px] max-h-[860px] overflow-hidden bg-[var(--2pt-black)]"
    >
      <div className="absolute inset-0 case-ken-burns">
        <Image
          src={s.src}
          alt={s.alt}
          fill
          sizes="100vw"
          quality={85}
          className="object-cover"
          style={{ objectPosition: s.position ?? "center" }}
        />
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/0" />
      <div className="relative h-full max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col justify-end pb-12 md:pb-20">
        <p className="flex items-center gap-2.5 mb-5 text-[10px] font-mono tracking-[0.3em] uppercase text-white/70">
          <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
          {s.kicker}
        </p>
        <p
          className="max-w-[1000px] font-medium tracking-[-0.035em] leading-[1.0] text-white [text-wrap:balance]"
          style={{ fontSize: "clamp(36px, 6vw, 96px)" }}
        >
          {s.line}
        </p>
      </div>
    </section>
  )
}
