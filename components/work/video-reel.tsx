"use client"

import { useEffect, useRef, useState } from "react"
import type { CaseStudy } from "@/lib/cases"
import type { Tone } from "@/lib/palette"

type Props = {
  reel: NonNullable<CaseStudy["reel"]>
  tone: Tone
  client: string
}

// The stage is near-black, so a dark case colour hands over to its ink.
function accentOnDark(tone: Tone) {
  const n = parseInt(tone.bg.slice(1), 16)
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)
  return lum < 40 ? tone.ink : tone.bg
}

/**
 * A drifting strip of films, as they ran. Four or more clips drift in a
 * doubled CSS marquee; three or fewer sit still in a row. Videos play only while the
 * reel is on screen, everything pauses on hover, and reduced motion gets
 * a still, scrollable row of posters.
 */
export function VideoReel({ reel, tone, client }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [reduced, setReduced] = useState(false)
  const accent = accentOnDark(tone)

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const vids = ref.current?.querySelectorAll("video") ?? []
    vids.forEach((v) => {
      if (playing && !reduced) v.play().catch(() => {})
      else v.pause()
    })
  }, [playing, reduced])

  // Stills always sit in a grid; three films or fewer sit still in a row,
  // because looping them reads as repetition.
  const isImage = (src: string) => /\.(jpe?g|png|webp)$/i.test(src)
  const allImages = reel.clips.every((c) => isImage(c.src))
  const isStatic = allImages || reel.clips.length <= 3
  // Longer reels repeat so one set is wide enough to fill a 2560px screen.
  const set = Array.from({ length: Math.max(1, Math.ceil(6 / reel.clips.length)) }, () => reel.clips).flat()
  const strip = reduced ? reel.clips : [...set, ...set]
  const aspect = reel.aspect ?? "9/16"
  const n = reel.clips.length
  const cols =
    n === 1 ? "grid-cols-1 max-w-[720px]" : n === 2 ? "grid-cols-1 sm:grid-cols-2" : n === 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2 md:grid-cols-3"
  const tile =
    aspect === "16/9"
      ? "w-[clamp(280px,34vw,520px)]"
      : aspect === "1/1" || aspect === "4/5"
        ? "w-[clamp(220px,24vw,360px)]"
        : "w-[clamp(168px,17vw,248px)]"

  return (
    <section aria-label={`${client} creative reel`} className="bg-[#0A0A0C] text-white overflow-hidden">
      <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 pt-20 md:pt-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16 items-end mb-10 md:mb-14">
          <div className="md:col-span-7">
            <p className="flex items-center gap-2 mb-6 text-[10px] font-mono tracking-[0.3em] uppercase text-white/50">
              <span aria-hidden className="w-2 h-2" style={{ backgroundColor: accent }} />
              {reel.eyebrow}
            </p>
            <h2 className="text-[32px] md:text-[48px] min-[1920px]:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] [text-wrap:balance]">
              {reel.title}
            </h2>
          </div>
          <p className="md:col-span-5 md:pb-2 text-[15px] md:text-[17px] leading-[1.6] text-white/60 max-w-[420px] [text-wrap:pretty]">
            {reel.caption}
          </p>
        </div>
      </div>

      {isStatic ? (
        <div
          ref={ref}
          className={`${
            // Portrait films get a narrower row so two or three phones don't fill the screen.
            aspect === "9/16" && n <= 2
              ? "max-w-[720px]"
              : aspect === "9/16" && n === 3
                ? "max-w-[980px]"
                : "max-w-[1200px] min-[1920px]:max-w-[1440px]"
          } mx-auto px-6 md:px-12 pb-20 md:pb-28 grid gap-4 md:gap-6 ${
            n === 3 && !allImages ? "grid-cols-1 sm:grid-cols-3" : n === 2 && aspect === "9/16" ? "grid-cols-2" : cols
          }`}
        >
          {reel.clips.map((clip) => (
            <figure key={clip.src}>
              <div className="relative overflow-hidden bg-white/[0.04] border border-white/10" style={{ aspectRatio: aspect }}>
                {isImage(clip.src) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={clip.src} alt={clip.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <video
                    src={clip.src}
                    poster={clip.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={clip.label}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
              </div>
              <figcaption className="mt-3 text-[10px] font-mono tracking-[0.22em] uppercase text-white/45 truncate">
                {clip.label}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
      <div ref={ref} className={`group relative pb-20 md:pb-28 ${reduced ? "overflow-x-auto" : ""}`}>
        <div
          className={`flex gap-4 md:gap-6 w-max ${
            reduced ? "px-6 md:px-12" : "video-reel-track pr-4 md:pr-6"
          } ${playing ? "is-playing" : ""}`}
        >
          {strip.map((clip, i) => (
            <figure key={`${clip.src}-${i}`} className={`shrink-0 ${tile}`} aria-hidden={i >= reel.clips.length ? true : undefined}>
              <div className="relative overflow-hidden bg-white/[0.04] border border-white/10" style={{ aspectRatio: aspect }}>
                {isImage(clip.src) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={clip.src} alt={clip.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <video
                    src={clip.src}
                    poster={clip.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={clip.label}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
              </div>
              <figcaption className="mt-3 text-[10px] font-mono tracking-[0.22em] uppercase text-white/45 truncate">
                {clip.label}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 mt-6 text-[10px] font-mono tracking-[0.25em] uppercase text-white/30 hidden md:block">
          Hover to pause
        </p>
      </div>
      )}
    </section>
  )
}
