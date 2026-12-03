"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

/**
 * Hero — billboard edition.
 *
 * One oversized typographic statement at viewport scale, laid over a
 * full-bleed slowly-rotating sequence of client photography. The old
 * stats strip, deploy-log noise and runtime chrome are gone; what
 * remains is the brand claim, the city clocks, the Anthropic line
 * and a scroll cue.
 *
 * Image cycle: five client shots, 6s each, slow crossfade, subtle
 * Ken Burns-style scale drift so every frame feels lived in.
 */

const HERO_IMAGES = [
  { src: "/images/work/barker-beds/barker-puppy.jpg", alt: "Barker Beds — big dog on bed" },
  { src: "/images/yamaha-genos2-studio.png", alt: "Yamaha — Genos2 keyboard studio" },
  { src: "/images/work/pedigree/pedigree-aleksandra-1.jpg", alt: "Pedigree — household moment" },
  { src: "/images/dreamies-osakashoot-highres-65.jpg", alt: "Dreamies — cat with pack" },
  { src: "/images/harkenall-1.jpg", alt: "Harken Sweets — packshot" },
]

const CYCLE_MS = 6000

function useTime() {
  const [t, setT] = useState<Date | null>(null)
  useEffect(() => {
    setT(new Date())
    const i = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(i)
  }, [])
  return t
}

const fmtTime = (t: Date | null, tz: "America/New_York" | "Europe/London") =>
  t
    ? t.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: tz,
      })
    : "··:··"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  const [frame, setFrame] = useState(0)
  const time = useTime()

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % HERO_IMAGES.length)
    }, CYCLE_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative h-dvh min-h-[720px] w-full overflow-hidden bg-[var(--2pt-black)] text-[var(--2pt-white)]">
      {/* Full-bleed image carousel */}
      <div className="absolute inset-0">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0"
            style={{
              opacity: i === frame ? 1 : 0,
              transition: "opacity 1800ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
            aria-hidden={i !== frame}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
              style={{
                transform: i === frame ? "scale(1.06)" : "scale(1.0)",
                transformOrigin: "50% 50%",
                transition:
                  "transform 7000ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Dark overlay — bottom-weighted gradient so lower type reads */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 35%, rgba(10,10,10,0.55) 60%, rgba(10,10,10,0.9) 100%)",
        }}
      />

      {/* Subtle noise layer */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.15] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1.2px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* Left-edge green hairline */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-[var(--2pt-green)]/55 to-transparent pointer-events-none"
      />

      {/* TOP STRIP */}
      <div
        className={`absolute top-0 inset-x-0 z-10 px-6 md:px-12 pt-14 md:pt-16 flex items-center justify-between text-[10px] font-mono tracking-[0.3em] uppercase transition-opacity duration-[1200ms] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="relative inline-flex w-1.5 h-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--2pt-green)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--2pt-green)]" />
          </span>
          <span className="text-[var(--2pt-white)]/70">Live</span>
          <span className="text-[var(--2pt-white)]/30 hidden md:inline">·</span>
          <span className="text-[var(--2pt-white)]/55 hidden md:inline">
            Two Point Technologies
          </span>
        </div>
        <div className="flex items-center gap-6 text-[var(--2pt-white)]/55">
          <span>
            <span className="text-[var(--2pt-white)]/35 mr-2">NYC</span>
            <span className="tabular-nums">{fmtTime(time, "America/New_York")}</span>
          </span>
          <span>
            <span className="text-[var(--2pt-white)]/35 mr-2">LDN</span>
            <span className="tabular-nums">{fmtTime(time, "Europe/London")}</span>
          </span>
        </div>
      </div>

      {/* HEADLINE — oversized billboard type, vertically centered-low */}
      <div className="absolute inset-0 flex flex-col justify-end z-10 px-6 md:px-12 pb-32 md:pb-40">
        <h1 className="max-w-[1600px]">
          <span
            className={`block font-semibold tracking-[-0.045em] leading-[0.88] text-[var(--2pt-white)] transition-all duration-[1200ms] ease-out ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{
              fontSize: "clamp(56px, 15vw, 220px)",
              transitionDelay: "180ms",
            }}
          >
            The agency
          </span>
          <span
            className={`block font-semibold tracking-[-0.045em] leading-[0.88] text-[var(--2pt-white)]/55 transition-all duration-[1200ms] ease-out ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{
              fontSize: "clamp(56px, 15vw, 220px)",
              transitionDelay: "320ms",
            }}
          >
            built for
          </span>
          <span
            className={`block font-semibold tracking-[-0.045em] leading-[0.88] text-[var(--2pt-green)] transition-all duration-[1200ms] ease-out ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{
              fontSize: "clamp(56px, 15vw, 220px)",
              transitionDelay: "460ms",
            }}
          >
            the AI era.
          </span>
        </h1>

        {/* Supporting line + anthropic + CTA */}
        <div
          className={`mt-10 md:mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6 transition-opacity duration-[1400ms] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "900ms" }}
        >
          <div className="max-w-[560px]">
            <p className="text-[14px] md:text-[16px] leading-[1.55] text-[var(--2pt-white)]/75">
              Strategy, creative, media, brand, customer intelligence,
              technology. Six disciplines, one studio, AI engineers alongside.
            </p>
            <p className="mt-3 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-white)]/45">
              In partnership with{" "}
              <a
                href="https://www.anthropic.com/partners"
                className="text-[var(--2pt-green)]/95 hover:text-[var(--2pt-green)] transition-colors duration-500 border-b border-[var(--2pt-green)]/35 hover:border-[var(--2pt-green)] pb-px"
              >
                Anthropic
              </a>{" "}
              · Claude Partner Network
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-white)]/80 hover:text-[var(--2pt-white)] transition-colors duration-500 border-b border-[var(--2pt-white)]/25 hover:border-[var(--2pt-white)] pb-1 self-start md:self-auto whitespace-nowrap"
          >
            See the work
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>

      {/* Image attribution ticker — subtly shows which client is on screen */}
      <div
        className="absolute bottom-6 right-6 md:right-12 z-10 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-white)]/45"
        aria-hidden
      >
        <span className="text-[var(--2pt-white)]/30 mr-2">
          {(frame + 1).toString().padStart(2, "0")} / {HERO_IMAGES.length.toString().padStart(2, "0")}
        </span>
        {HERO_IMAGES[frame].alt.split(" — ")[0]}
      </div>
    </section>
  )
}
