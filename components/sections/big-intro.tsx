/**
 * BigIntro — the "cut through the noise" moment.
 *
 * Molecular Sound anchors its homepage with one huge display paragraph
 * carrying the key brand claim with the critical phrase in brand colour.
 * This section does the same for 2pt: oversized body copy, one green
 * highlight, left-rail eyebrow, breathing white space above and below.
 */

export function BigIntro() {
  return (
    <section
      id="intro"
      aria-label="About"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
        {/* Left eyebrow */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            Studio
          </div>
        </div>

        {/* Body claim */}
        <div className="md:col-span-10">
          <p
            className="font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]"
            style={{ fontSize: "clamp(28px, 4vw, 54px)" }}
          >
            Two Point Technologies is an AI consultancy for marketing
            departments. We deploy production AI inside the CMO office across
            New York and London. The{" "}
            <span className="text-[var(--2pt-green)]">
              client owns the system
            </span>{" "}
            at the end of the engagement. No subscription lock-in. No AOR
            dependency. Just the software that runs the next decade of
            marketing.
          </p>
        </div>
      </div>
    </section>
  )
}
