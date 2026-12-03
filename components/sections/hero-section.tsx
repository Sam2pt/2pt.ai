"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

/**
 * Hero — agency-first edition.
 *
 * Says in one glance what 2pt sells: campaigns, creative, media, brand.
 * No tech-company chrome. No streaming logs. No stats strip. One
 * declarative line, one supporting sentence, one big full-bleed
 * client-work image anchoring it. The AI-engineering layer is
 * mentioned but doesn't dominate the frame.
 *
 * Image cycles through client work on a slow crossfade so the hero
 * surface always reads "look at what we make."
 */

const HERO_IMAGES = [
  { src: "/images/work/barker-beds/barker-puppy.jpg", client: "Barker Beds", kind: "DTC / pet / media" },
  { src: "/images/yamaha-genos2-studio.png", client: "Yamaha Music School", kind: "Global launch / SEO + GEO" },
  { src: "/images/work/pedigree/pedigree-aleksandra-1.jpg", client: "Pedigree", kind: "Global petcare / brand platform" },
  { src: "/images/dreamies-osakashoot-highres-65.jpg", client: "Dreamies", kind: "Global petcare / brand + creative" },
  { src: "/images/harkenall-1.jpg", client: "Harken Sweets", kind: "DTC confectionery / retail media" },
]

const CYCLE_MS = 5000

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const id = setInterval(() => setFrame((f) => (f + 1) % HERO_IMAGES.length), CYCLE_MS)
    return () => clearInterval(id)
  }, [])

  const current = HERO_IMAGES[frame]

  return (
    <section className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] pt-28 md:pt-32 pb-16 md:pb-20 px-6 md:px-12">
      <div className="max-w-[1700px] mx-auto">
        {/* Two-column hero: left = words, right = big image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          {/* Words */}
          <div className="lg:col-span-6 xl:col-span-5">
            <p
              className={`text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-8 transition-opacity duration-[1200ms] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)] mr-3 translate-y-[-1px]" />
              Agency · Two Point Technologies · NYC · LDN
            </p>

            <h1
              className={`font-semibold tracking-[-0.03em] leading-[0.98] text-[var(--2pt-black)] [text-wrap:balance] transition-all duration-[1200ms] ease-out ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{
                fontSize: "clamp(40px, 5.6vw, 84px)",
                transitionDelay: "150ms",
              }}
            >
              We make modern marketing work.{" "}
              <span className="text-[var(--2pt-black)]/55">With AI engineers</span>{" "}
              <span className="text-[var(--2pt-green)]">alongside.</span>
            </h1>

            <p
              className={`mt-8 md:mt-10 text-[17px] md:text-[19px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[480px] [text-wrap:pretty] transition-opacity duration-[1400ms] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "480ms" }}
            >
              Strategy, creative, media, brand. Shipped at the pace a modern
              marketing team actually needs. AI engineers sit inside the pod,
              so the work ships faster and the system you build stays yours.
            </p>

            <div
              className={`mt-10 md:mt-12 flex flex-wrap items-center gap-6 transition-opacity duration-[1400ms] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "720ms" }}
            >
              <Link
                href="/work"
                className="group inline-flex items-center gap-3 px-5 h-11 rounded-full bg-[var(--2pt-black)] text-[var(--2pt-white)] hover:bg-[var(--2pt-green)] hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase">
                  See the work
                </span>
                <span aria-hidden className="text-sm group-hover:translate-x-0.5 transition-transform duration-500">
                  →
                </span>
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/75 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1"
              >
                What we do
              </Link>
              <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45">
                In partnership with{" "}
                <a
                  href="https://www.anthropic.com/partners"
                  className="text-[var(--2pt-black)]/75 hover:text-[var(--2pt-green)] transition-colors duration-500"
                >
                  Anthropic
                </a>
              </p>
            </div>
          </div>

          {/* Big image */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div
              className={`relative w-full overflow-hidden transition-opacity duration-[1400ms] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
              style={{ aspectRatio: "5/4", transitionDelay: "260ms" }}
            >
              {HERO_IMAGES.map((img, i) => (
                <div
                  key={img.src}
                  className="absolute inset-0"
                  style={{
                    opacity: i === frame ? 1 : 0,
                    transition: "opacity 1800ms cubic-bezier(0.4,0,0.2,1)",
                  }}
                  aria-hidden={i !== frame}
                >
                  <Image
                    src={img.src}
                    alt={img.client}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                    style={{
                      transform: i === frame ? "scale(1.04)" : "scale(1.0)",
                      transformOrigin: "50% 50%",
                      transition:
                        "transform 6000ms cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />
                </div>
              ))}

              {/* Image attribution bar */}
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 flex items-end justify-between bg-gradient-to-t from-[rgba(10,10,10,0.75)] to-transparent text-[var(--2pt-white)]">
                <div>
                  <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/60">
                    Currently showing
                  </div>
                  <div className="mt-1.5 text-[18px] md:text-[22px] font-medium tracking-[-0.015em]">
                    {current.client}
                  </div>
                  <div className="mt-0.5 text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-white)]/65">
                    {current.kind}
                  </div>
                </div>
                <div className="text-[10px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-white)]/55">
                  {(frame + 1).toString().padStart(2, "0")} /{" "}
                  {HERO_IMAGES.length.toString().padStart(2, "0")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
