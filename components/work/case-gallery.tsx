import Image from "next/image"
import type { CaseStudy } from "@/lib/cases"
import type { Tone } from "@/lib/palette"

type Gallery = NonNullable<CaseStudy["galleries"]>[number]

const SPAN: Record<NonNullable<Gallery["items"][number]["span"]>, string> = {
  wide: "md:col-span-2 aspect-[2/1]",
  tall: "md:row-span-2 aspect-[2/3] md:aspect-auto",
  square: "aspect-square",
}

/** Bento grid of finished work: stills, or short looping films (mp4). */
export function CaseGallery({ gallery: g, tone }: { gallery: Gallery; tone: Tone }) {
  return (
    <section aria-label={g.eyebrow} className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-28">
      <div className="border-t border-[var(--2pt-black)]/10 pt-12 md:pt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16 mb-10 md:mb-14">
        <div className="md:col-span-7">
          <p className="flex items-center gap-2 mb-5 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
            <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
            {g.eyebrow}
          </p>
          <h2 className="text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-[var(--2pt-black)] [text-wrap:balance]">
            {g.title}
          </h2>
        </div>
        <p className="md:col-span-5 md:self-end text-[15px] md:text-[17px] leading-[1.6] text-[var(--2pt-black)]/65 [text-wrap:pretty]">
          {g.caption}
        </p>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 grid-flow-dense">
        {g.items.map((it) => (
          <li key={it.src} className={`relative overflow-hidden bg-[var(--2pt-black)]/5 ${SPAN[it.span ?? "square"]}`} style={it.bg ? { backgroundColor: it.bg } : undefined}>
            {it.src.endsWith(".mp4") ? (
              <video
                src={it.src}
                poster={it.poster}
                muted
                loop
                autoPlay
                playsInline
                aria-label={it.alt}
                className={`absolute inset-0 w-full h-full ${it.fit === "contain" ? "object-contain" : "object-cover"} motion-reduce:hidden`}
              />
            ) : (
              <Image
                src={it.src}
                alt={it.alt}
                fill
                sizes={it.span === "wide" ? "(max-width: 768px) 100vw, 800px" : "(max-width: 768px) 100vw, 400px"}
                quality={88}
                className={`${it.fit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-[1200ms] ease-out hover:scale-[1.03] motion-reduce:transition-none`}
                style={{ objectPosition: it.position ?? "center" }}
              />
            )}
            {it.poster && it.src.endsWith(".mp4") ? (
              // Reduced motion: show the still instead of the loop.
              <Image src={it.poster} alt="" aria-hidden fill sizes="800px" className={`${it.fit === "contain" ? "object-contain" : "object-cover"} hidden motion-reduce:block`} />
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
