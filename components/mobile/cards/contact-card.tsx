"use client"

/**
 * ContactCard — conversion CTA on a dark canvas with a giant tappable
 * button that opens the shared ContactModal.
 */

import { openContactModal } from "@/components/ui/contact-modal"

import { ArrowRight } from "lucide-react"
import { useInView } from "@/components/mobile/use-in-view"

export function ContactCard({ index }: { index: number }) {
  const { ref } = useInView<HTMLElement>(0.5)


  return (
    <section
      ref={ref}
      data-card-index={index}
      className="relative h-[100dvh] w-full snap-start overflow-hidden bg-[var(--2pt-black)] text-[var(--2pt-white)] flex flex-col"
    >
      {/* Green wash anchor */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 30% 70%, rgba(74,222,128,0.18) 0%, rgba(74,222,128,0.05) 35%, transparent 65%)",
        }}
      />

      {/* Top eyebrow */}
      <div className="relative z-10 pt-16 px-6 flex items-center gap-2.5">
        <span className="relative inline-flex">
          <span className="w-1.5 h-1.5 bg-[var(--2pt-green)] rounded-full" />
          <span className="absolute inset-0 w-1.5 h-1.5 bg-[var(--2pt-green)] rounded-full animate-ping opacity-60" />
        </span>
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-white)]/55">
          Start a project
        </span>
      </div>

      {/* Headline */}
      <div className="relative z-10 px-6 mt-10">
        <h2
          className="text-[30px] font-semibold tracking-[-0.025em] leading-[1.08] mb-5"
          style={{
            transition: "opacity 800ms ease-out 180ms, transform 800ms cubic-bezier(0.16,1,0.3,1) 180ms",
          }}
        >
          <span className="block text-[var(--2pt-white)]">
            Bring us the brief.
          </span>
          <span className="block text-[var(--2pt-white)]/55">
            We&rsquo;ll take it to market.
          </span>
        </h2>
        <p
          className="text-[14px] text-[var(--2pt-white)]/65 leading-relaxed"
          style={{
            transition: "opacity 800ms ease-out 420ms",
          }}
        >
          Strategy, creative, media and the software underneath. Tell us what you&rsquo;re launching and when.
        </p>
      </div>

      {/* Tap CTA — opens the contact modal (real form) */}
      <div className="relative z-10 px-6 mt-10 space-y-3">
        <button
          type="button"
          onClick={() => openContactModal()}
          className="group flex items-center justify-between gap-4 w-full pl-6 pr-5 py-[22px] bg-[var(--2pt-green)] text-[var(--2pt-black)] rounded-[14px] active:scale-[0.98] transition-transform duration-150"
          style={{
            transition: "opacity 700ms ease-out 600ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 600ms",
            boxShadow:
              "0 14px 36px -18px rgba(74,222,128,0.55), 0 2px 6px -2px rgba(74,222,128,0.18)",
          }}
        >
          <span className="flex flex-col items-start gap-1.5 min-w-0">
            <span className="text-[10px] font-mono tracking-[0.24em] uppercase opacity-65">
              Get in touch
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.01em] leading-tight truncate max-w-full">
              Send us a message
            </span>
          </span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>
        <a
          href="mailto:info@twopointtechnologies.com"
          className="block text-center text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-white)]/45 hover:text-[var(--2pt-white)]/85 transition-colors duration-300"
        >
          or email info@twopointtechnologies.com
        </a>
      </div>
    </section>
  )
}
