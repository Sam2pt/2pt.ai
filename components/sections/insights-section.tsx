import Link from "next/link"

/**
 * Insights — three POV cards drawn from the Playbook.
 *
 * Reads as editorial content, not a blog promo. Three strong opinions the
 * firm makes out loud, each with a one-paragraph expansion and a link into
 * the Playbook for the full argument.
 *
 * Mirrors the Services row rhythm so Services and Insights read as a pair:
 * what we do, how we think. Studio sits between.
 */

type Insight = {
  index: string
  hook: string
  body: string
  source: string
  hash: string
}

const INSIGHTS: Insight[] = [
  {
    index: "I.",
    hook: "Targeting is solved. Creative is the leverage.",
    body: "Advantage+, Performance Max, broad by default. Anyone can target. NCSolutions and Nielsen put creative at 49% of incremental sales and targeting at 11%. Most marketing orgs invest in the reverse ratio.",
    source: "From the Playbook · How we see it",
    hash: "seeing",
  },
  {
    index: "II.",
    hook: "Retail media is the biggest new surface with the worst creative in it.",
    body: "Amazon, Walmart, Instacart, Kroger. The ad, the shelf and the till are the same system, so the job is disambiguation, not persuasion. Most brands upload a product cut-out and a headline written by whoever had the file open.",
    source: "From the Playbook · How we see it",
    hash: "seeing",
  },
  {
    index: "III.",
    hook: "Owned systems beat rented ones.",
    body: "A tool someone else operates for you is a tool you cannot change. A system your team runs is a system that gets better every week. This is why every engagement ends in ownership.",
    source: "From the Playbook · How we see it",
    hash: "seeing",
  },
]

export function InsightsSection() {
  return (
    <section
      id="insights"
      aria-label="Insights"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-32 md:py-48 px-8 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-20 md:mb-28">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
              <span className="text-[var(--2pt-black)]/30 mr-2">Insights</span>
              Arguments we make out loud
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end">
            <h2 className="md:col-span-8 text-[44px] md:text-[72px] lg:text-[80px] font-medium tracking-[-0.03em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]">
              <span className="block">Three things we</span>
              <span className="block text-[var(--2pt-black)]/55">
                believe about
              </span>
              <span className="block">
                marketing in{" "}
                <span className="text-[var(--2pt-green)]">this era.</span>
              </span>
            </h2>

            <p className="md:col-span-4 text-[15px] md:text-[16px] leading-[1.7] text-[var(--2pt-black)]/65 max-w-[380px] [text-wrap:pretty]">
              Positions the firm has taken, written up so a client knows what
              they are signing up for. The full set of nine lives in the
              Playbook.
            </p>
          </div>
        </header>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--2pt-black)]/10 border border-[var(--2pt-black)]/10">
          {INSIGHTS.map((i) => (
            <article
              key={i.index}
              className="bg-[var(--2pt-white)] p-8 md:p-10 flex flex-col"
            >
              <span className="text-[11px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-green)] mb-10">
                {i.index}
              </span>

              <h3 className="text-[22px] md:text-[26px] font-medium tracking-[-0.02em] leading-[1.15] text-[var(--2pt-black)] [text-wrap:balance] mb-6">
                {i.hook}
              </h3>

              <p className="text-[14px] md:text-[15px] leading-[1.65] text-[var(--2pt-black)]/70 [text-wrap:pretty] flex-grow">
                {i.body}
              </p>

              <Link
                href={`/playbook#${i.hash}`}
                className="group mt-10 inline-flex items-baseline gap-2 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 hover:text-[var(--2pt-black)] transition-colors duration-500 self-start"
              >
                <span>{i.source}</span>
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </article>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-baseline border-t border-[var(--2pt-black)]/10 pt-10 md:pt-14">
          <p className="md:col-span-7 text-[15px] md:text-[17px] leading-[1.55] text-[var(--2pt-black)]/65 max-w-[560px]">
            Nine positions in all, and a set of templates to use them. Written
            for marketing operators, not AI tourists.
          </p>
          <div className="md:col-span-5 flex md:justify-end">
            <Link
              href="/playbook"
              className="group inline-flex items-baseline gap-3 text-[13px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1"
            >
              Read the playbook
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
