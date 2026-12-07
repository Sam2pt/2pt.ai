"use client"

import { useRef, useEffect, useState } from "react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { openContactModal } from "@/components/ui/contact-modal"

export function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const [isInView, setIsInView] = useState(false)
  const [time, setTime] = useState<Date | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true)
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setTime(new Date())
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const fmt = (tz: "America/New_York" | "Europe/London") =>
    time
      ? time.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: tz,
        })
      : "··:··"

  return (
    <section ref={ref} id="contact" className="relative">
      {/* CONVERSION — light hook at the top */}
      <div className="relative bg-[var(--2pt-white)] text-[var(--2pt-black)] py-24 md:py-36 border-t border-[var(--2pt-black)]/8">
        <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-16">
          {/* Eyebrow */}
          <div
            className={`flex items-center gap-2.5 mb-12 transition-opacity duration-1000 ${
              isInView ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="w-1.5 h-1.5 bg-[var(--2pt-accent)]" />
            <span className="text-[10px] tracking-[0.3em] text-[var(--2pt-black)]/50 font-mono uppercase">
              Start a project
            </span>
          </div>

          {/* Headline — invitation to see the future state, not a transaction */}
          <h2 className="text-[30px] sm:text-[40px] md:text-[52px] lg:text-[64px] font-semibold tracking-[-0.025em] leading-[1.08] max-w-4xl mb-12">
            <span
              className={`block text-[var(--2pt-black)] transition-all duration-[1200ms] ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              Bring us the brief.
            </span>
            <span
              className={`block text-[var(--2pt-black)]/55 transition-all duration-[1200ms] ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "350ms" }}
            >
              We&rsquo;ll take it to market.
            </span>
          </h2>

          {/* Body — modernization thesis: we rebuild the marketing function for the AI decade */}
          <p
            className={`text-lg md:text-xl text-[var(--2pt-black)]/65 max-w-2xl leading-relaxed mb-12 transition-all duration-[1200ms] ease-out ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "550ms" }}
          >
            Strategy, creative, media and the software underneath. One studio across New York and London.{" "}
            <span className="text-[var(--2pt-black)]">Tell us what you&rsquo;re launching and when. We reply within one business day.</span>
          </p>

          {/* CTA */}
          <div
            className={`flex flex-wrap items-center gap-5 md:gap-8 transition-all duration-[1200ms] ease-out ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "750ms" }}
          >
            <button
              type="button"
              onClick={() => openContactModal()}
              className="hover-plate group inline-flex items-center gap-3 px-5 h-12 bg-[var(--2pt-black)] text-[var(--2pt-white)] hover:bg-[var(--2pt-accent)] hover:text-[var(--2pt-accent-soft)] transition-colors duration-500"
            >
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase">
                Send us a message
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-500" />
            </button>
            <a
              href="mailto:info@twopointtechnologies.com"
              className="group inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] transition-colors duration-500"
            >
              <span className="border-b border-[var(--2pt-black)]/25 group-hover:border-[var(--2pt-black)] pb-0.5 transition-colors duration-500">
                or email info@twopointtechnologies.com
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* MASTHEAD — full-bleed dark closer. Editorial / publication back cover.
          Top edge shadow + thin green hairline above so it reads as a deliberate
          layer landing on the conversion block rather than a flat colour swap. */}
      <div
        className="relative bg-[var(--2pt-black)] text-[var(--2pt-white)] overflow-hidden"
        style={{
          boxShadow:
            "0 -1px 0 rgba(36,51,224,0.25), 0 -18px 36px -18px rgba(10,10,10,0.18)",
        }}
      >
        {/* Faint dot grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Ambient drifting orb */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-1/2 left-1/2 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] -translate-x-1/2 -translate-y-1/2 animate-drift animate-morph"
            style={{
              background:
                "radial-gradient(circle at 45% 50%, rgba(36,51,224,0.18) 0%, rgba(36,51,224,0.05) 50%, transparent 75%)",
              filter: "blur(10px)",
            }}
          />
        </div>

        <div className="relative max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-16 py-24 md:py-32">
          {/* Top — masthead label + live clocks */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-20 md:mb-24 pb-8 border-b border-[var(--2pt-white)]/10">
            <div className="flex items-center gap-3">
              <span className="text-[10px] tracking-[0.3em] text-[var(--2pt-white)]/45 font-mono uppercase">
                Two Point Technologies
              </span>
            </div>
            <div className="flex items-center gap-5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--2pt-white)]/45">
              <span className="flex items-center gap-1.5">
                <span className="text-[var(--2pt-white)]/35">NYC</span>
                <span className="text-[var(--2pt-white)] tabular-nums">{fmt("America/New_York")}</span>
              </span>
              <span className="w-px h-3 bg-[var(--2pt-white)]/15" />
              <span className="flex items-center gap-1.5">
                <span className="text-[var(--2pt-white)]/35">LDN</span>
                <span className="text-[var(--2pt-white)] tabular-nums">{fmt("Europe/London")}</span>
              </span>
            </div>
          </div>

          {/* Oversized wordmark — the masthead title */}
          <div className="mb-16 md:mb-20">
            <h3
              className="font-medium leading-[0.86] text-[var(--2pt-white)] whitespace-nowrap"
              style={{
                fontSize: "clamp(40px, 11.5vw, 196px)",
                letterSpacing: "-0.055em",
              }}
            >
              Two Point
              <br />
              Technologies<span className="text-[var(--2pt-accent-soft)]">.</span>
            </h3>
            <p className="mt-8 text-[15px] md:text-[18px] text-[var(--2pt-white)]/60 font-medium">
              The integrated innovation studio for the intelligent age.
            </p>
          </div>

          {/* Publication colophon — single column on mobile so long values
              (email, address) get full width without collisions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-10 pb-12 border-b border-[var(--2pt-white)]/10">
            {/* New York */}
            <div>
              <a href="/new-york" className="block text-[10px] tracking-[0.3em] text-[var(--2pt-accent-soft)] font-mono uppercase mb-4 hover:text-[var(--2pt-white)] transition-colors duration-500">
                New York
              </a>
              <div className="text-base text-[var(--2pt-white)] leading-relaxed">447 Broadway</div>
              <div className="text-sm text-[var(--2pt-white)]/55 leading-relaxed">2nd Floor</div>
              <div className="text-sm text-[var(--2pt-white)]/55 leading-relaxed">New York, NY 10013</div>
            </div>

            {/* London */}
            <div>
              <a href="/london" className="block text-[10px] tracking-[0.3em] text-[var(--2pt-accent-soft)] font-mono uppercase mb-4 hover:text-[var(--2pt-white)] transition-colors duration-500">
                London
              </a>
              <div className="text-base text-[var(--2pt-white)] leading-relaxed">45 Fitzroy Street</div>
              <div className="text-sm text-[var(--2pt-white)]/55 leading-relaxed">4th Floor, Silverstream House</div>
              <div className="text-sm text-[var(--2pt-white)]/55 leading-relaxed">Fitzrovia W1T 6EB</div>
            </div>

            {/* Contact */}
            <div>
              <div className="text-[10px] tracking-[0.3em] text-[var(--2pt-accent-soft)] font-mono uppercase mb-4">
                Contact
              </div>
              <a
                href="mailto:info@twopointtechnologies.com"
                className="block text-[15px] text-[var(--2pt-white)] hover:text-[var(--2pt-accent-soft)] transition-colors duration-500 leading-relaxed [overflow-wrap:anywhere]"
              >
                info@twopointtechnologies.com
              </a>
            </div>

            {/* Partnership */}
            <div>
              <div className="text-[10px] tracking-[0.3em] text-[var(--2pt-accent-soft)] font-mono uppercase mb-4">
                Partnership
              </div>
              <a
                href="https://www.anthropic.com/partners"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-base text-[var(--2pt-white)] hover:text-[var(--2pt-accent-soft)] transition-colors duration-500"
              >
                Anthropic
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500" />
              </a>
              <div className="text-sm text-[var(--2pt-white)]/55 leading-relaxed">
                Claude Partner Network
              </div>
            </div>
          </div>

          {/* Reference strip — cross-links to evergreen pages */}
          <nav
            aria-label="Reference"
            className="pt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] tracking-[0.28em] font-mono uppercase text-[var(--2pt-white)]/45"
          >
            {[
              ["Work", "/work"],
              ["Services", "/services"],
              ["New York", "/new-york"],
              ["London", "/london"],
              ["Retail media", "/retail-media-agency"],
              ["AI creative", "/ai-creative-agency"],
              ["CPG", "/cpg-marketing-agency"],
              ["Paid social", "/paid-social-agency"],
              ["Studio", "/studio"],
              ["Insights", "/insights"],
              ["FAQ", "/faq"],
              ["Glossary", "/glossary"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="hover:text-[var(--2pt-accent-soft)] transition-colors duration-500"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Colophon strip — print-style detail bar */}
          <div className="pt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="flex items-center gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/2pt-box-white.svg" alt="2pt" className="w-8 h-8" />
              <span className="text-[10px] tracking-[0.25em] text-[var(--2pt-white)]/40 font-mono uppercase">
                &copy; {new Date().getFullYear()} Two Point Technologies · All rights reserved
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 bg-[var(--2pt-accent-soft)]" />
              <span className="text-[10px] tracking-[0.3em] text-[var(--2pt-white)]/45 font-mono uppercase">
                Founded 2017 · New York + London
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
