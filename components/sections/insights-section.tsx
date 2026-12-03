import Link from "next/link"

/**
 * Insights — positions the studio takes publicly.
 *
 * Twelve POVs, each rendered as a typographic cover tile on a tinted
 * canvas. Hook at display scale is the primary visual, body paragraph
 * sits underneath on light. Each tile carries a monochrome accent so
 * the wall reads as a set of distinct positions, not twelve variations
 * of grey. Deep-link into the Playbook for the full argument.
 */

type Insight = {
  index: string
  hook: string
  body: string
  source: string
  hash: string
  /** Tile hero colour. Keep a small palette for coherence. */
  tone: "green" | "ink" | "bone" | "clay" | "sky" | "plum"
}

const INSIGHTS: Insight[] = [
  {
    index: "01",
    hook: "Targeting is solved. Creative is the leverage.",
    body: "Advantage+, Performance Max, broad by default. Anyone can target. NCSolutions and Nielsen put creative at 49% of incremental sales and targeting at 11%. Most marketing orgs invest in the reverse ratio.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "green",
  },
  {
    index: "02",
    hook: "Retail media is the biggest new surface with the worst creative in it.",
    body: "Amazon, Walmart, Instacart, Kroger. The ad, the shelf and the till are the same system, so the job is disambiguation, not persuasion. Most brands upload a product cut-out and a headline written by whoever had the file open.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "clay",
  },
  {
    index: "03",
    hook: "Owned systems beat rented ones.",
    body: "A tool someone else operates for you is a tool you cannot change. A system your team runs is a system that gets better every week. This is why every engagement ends in ownership.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "ink",
  },
  {
    index: "04",
    hook: "Hard is not the same word as dead.",
    body: "DTC has been declared dead three times in six years while US e-commerce hit $1.234 trillion. When a channel gets called dead, look at the number it produced that year. Most declared-dead things are declared hard with a stronger adjective.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "bone",
  },
  {
    index: "05",
    hook: "What breaks in an era is usually the money, not the model.",
    body: "Cheap ads, cheap capital, and 'we'll sort margin later' do not survive a rate cycle. That is not a channel dying, it is a subsidy ending. The channel is now a normal business that has to be good at things.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "sky",
  },
  {
    index: "06",
    hook: "You can no longer win with one perfect ad.",
    body: "In 2012 the country was in four feeds and sent things to each other. That room is gone. Feeds are personalised at scale, so reach is now assembled from many small audiences. Creative volume is a structural requirement, not a fashion.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "plum",
  },
  {
    index: "07",
    hook: "Forty versions of one ad is still one ad.",
    body: "Fatigue is not solved by cutdowns. Four reasons to buy is four experiments. Forty aspect ratios is one experiment. Diversity of idea beats diversity of format.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "green",
  },
  {
    index: "08",
    hook: "Not all your traffic is a person.",
    body: "Bot and crawler traffic is a meaningful share of the top of every funnel. Model it and price it out of the media plan. The waste is real and the fix is operational.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "ink",
  },
  {
    index: "09",
    hook: "Attribution is overrated. Watch the P&L.",
    body: "Last-click, MMM, MTA, incrementality tests. All useful. None of them decide the year. Cash into the business minus cash out of it does. Trust the bank statement.",
    source: "From the Playbook",
    hash: "seeing",
    tone: "clay",
  },
  {
    index: "10",
    hook: "The brief is the thing nobody edits. Fix that first.",
    body: "Every weak campaign we audit starts with a weak brief. The strategic noun is missing. The success measure is a vibe. The brand constraints are implicit. Half the studio's work is making sure the brief is the sharpest document in the room.",
    source: "From the studio",
    hash: "seeing",
    tone: "bone",
  },
  {
    index: "11",
    hook: "Every brand will have an AI stack. The question is who owns it.",
    body: "The alternative to rolling your own is renting someone else's roadmap. We build systems inside the client stack so the IP, the data and the decisions stay with the team that answers for the number.",
    source: "From the studio",
    hash: "seeing",
    tone: "sky",
  },
  {
    index: "12",
    hook: "Modern marketing is engineering. Treat it like it.",
    body: "The team that ships campaigns is the team that ships software now. Version control, rollback, live monitoring, incident review. The vocabulary of operations applies to media as cleanly as it applies to product.",
    source: "From the studio",
    hash: "seeing",
    tone: "plum",
  },
]

const TONES: Record<
  Insight["tone"],
  { bg: string; ink: string; accent: string; label: string }
> = {
  green: {
    bg: "#0F1511",
    ink: "rgba(255,255,255,0.95)",
    accent: "var(--2pt-green)",
    label: "rgba(255,255,255,0.6)",
  },
  ink: {
    bg: "#0A0A0A",
    ink: "rgba(255,255,255,0.95)",
    accent: "var(--2pt-green)",
    label: "rgba(255,255,255,0.55)",
  },
  bone: {
    bg: "#EEEBE4",
    ink: "rgba(10,10,10,0.9)",
    accent: "#4a3f2a",
    label: "rgba(10,10,10,0.5)",
  },
  clay: {
    bg: "#F2E0D4",
    ink: "rgba(30,15,5,0.92)",
    accent: "#8a3b1e",
    label: "rgba(30,15,5,0.55)",
  },
  sky: {
    bg: "#D9E6EC",
    ink: "rgba(10,25,35,0.92)",
    accent: "#1f4b6e",
    label: "rgba(10,25,35,0.55)",
  },
  plum: {
    bg: "#2a1a2e",
    ink: "rgba(255,255,255,0.95)",
    accent: "#c08dd8",
    label: "rgba(255,255,255,0.55)",
  },
}

export function InsightsSection() {
  return (
    <section
      id="insights"
      aria-label="Insights"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-24 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1700px] mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <div>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-5 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              Insights
            </p>
            <h2
              className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)] [text-wrap:balance] max-w-[1100px]"
              style={{ fontSize: "clamp(36px, 5vw, 76px)" }}
            >
              Positions we take out loud.
            </h2>
            <p className="mt-6 text-[15px] md:text-[17px] leading-[1.55] text-[var(--2pt-black)]/70 max-w-[640px]">
              Twelve arguments the studio has written down so a client knows
              what they are signing up for. Half from the Playbook, half
              drafted on the floor.
            </p>
          </div>
          <Link
            href="/playbook"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1 whitespace-nowrap self-start md:self-auto"
          >
            Open the Playbook
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </header>

        {/* Insight tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {INSIGHTS.map((i) => (
            <InsightTile key={i.index} insight={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function InsightTile({ insight }: { insight: Insight }) {
  const t = TONES[insight.tone]
  return (
    <Link
      href={`/playbook#${insight.hash}`}
      className="group block border border-[var(--2pt-black)]/10 bg-[var(--2pt-white)] hover:border-[var(--2pt-black)]/30 transition-colors duration-500"
    >
      {/* Cover tile */}
      <div
        className="relative aspect-[5/4] p-6 md:p-7 flex flex-col justify-between overflow-hidden"
        style={{ backgroundColor: t.bg }}
      >
        <div className="flex items-center justify-between">
          <span
            className="text-[10px] font-mono tabular-nums tracking-[0.25em]"
            style={{ color: t.label }}
          >
            {insight.index}
          </span>
          <span
            className="text-[10px] font-mono tracking-[0.25em] uppercase"
            style={{ color: t.label }}
          >
            {insight.source}
          </span>
        </div>
        <h3
          className="font-semibold tracking-[-0.025em] leading-[1.05] [text-wrap:balance]"
          style={{
            fontSize: "clamp(22px, 2.3vw, 34px)",
            color: t.ink,
          }}
        >
          {insight.hook}
        </h3>
        {/* Accent rule */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 h-[3px] transition-[width] duration-700"
          style={{
            width: "32%",
            backgroundColor: t.accent,
          }}
        />
      </div>

      {/* Body */}
      <div className="p-6 md:p-7">
        <p className="text-[14px] md:text-[15px] leading-[1.6] text-[var(--2pt-black)]/70 [text-wrap:pretty]">
          {insight.body}
        </p>
        <span className="mt-5 inline-flex items-baseline gap-2 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50 group-hover:text-[var(--2pt-black)] transition-colors duration-500">
          Read the argument
          <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  )
}
