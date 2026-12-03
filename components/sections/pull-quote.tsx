/**
 * PullQuote — one named client voice at display scale.
 *
 * Breaks up the vertical scroll with human credibility. Real quote,
 * real attribution, no asterisks. Lives on the homepage between the
 * services section and the method section as a credibility anchor.
 */

export function PullQuote() {
  return (
    <section
      aria-label="Client quote"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
        <div className="md:col-span-2">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            A client
          </p>
        </div>

        <blockquote className="md:col-span-10">
          <p
            className="font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]"
            style={{ fontSize: "clamp(32px, 4.8vw, 72px)" }}
          >
            <span className="text-[var(--2pt-green)]">&ldquo;</span>
            We engineered a different type of campaign by combining the right
            targeting with the right creative. We proved that even the busiest
            shelf can make room for{" "}
            <span className="text-[var(--2pt-green)]">something new.</span>
            <span className="text-[var(--2pt-green)]">&rdquo;</span>
          </p>
          <footer className="mt-10 flex items-baseline gap-4 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/60">
            <span className="w-8 h-px bg-[var(--2pt-black)]/25" />
            <span className="text-[var(--2pt-black)]/85">Katie</span>
            <span className="text-[var(--2pt-black)]/50">·</span>
            <span>Founder, Harken Sweets</span>
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
