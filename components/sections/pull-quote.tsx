import { TONES } from "@/lib/palette"

/**
 * PullQuote: one named client voice at display scale. Harken's case colour
 * appears only in the quote marks and rule.
 *
 * Breaks up the vertical scroll with human credibility. Real quote,
 * real attribution, no asterisks. Lives on the homepage between the
 * services section and the method section as a credibility anchor.
 */

const TONE = TONES.pinkTomato

export function PullQuote() {
  return (
    <section
      aria-label="Client quote"
      className="relative py-24 md:py-36 bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] border-y border-[var(--2pt-black)]/[0.06]"
    >
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 lg:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
        <div className="md:col-span-3 lg:col-span-2">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase flex items-center gap-3 text-[var(--2pt-black)]/55">
            <span className="w-1.5 h-1.5" style={{ backgroundColor: TONE.bg }} />
            Client voice
          </p>
        </div>

        <blockquote className="md:col-span-9 lg:col-span-10">
          <p
            className="font-medium tracking-[-0.025em] leading-[1.1] [text-wrap:balance] max-w-[1150px]"
            style={{ fontSize: "clamp(30px, 4.6vw, 76px)" }}
          >
            <span style={{ color: TONE.ink }}>&ldquo;</span>We engineered a different type of campaign by combining the
            right targeting with the right creative. We proved that even the
            busiest shelf can make room for something new.<span style={{ color: TONE.ink }}>&rdquo;</span>
          </p>
          <footer className="mt-10 md:mt-14 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/65">
            <span className="w-8 h-px self-center" style={{ backgroundColor: TONE.ink }} />
            <span className="font-semibold">Katie</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span className="basis-full sm:basis-auto pl-12 sm:pl-0">Founder, Harken Sweets</span>
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
