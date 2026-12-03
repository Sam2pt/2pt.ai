import type { CSSProperties } from "react"
import Link from "next/link"
import { GLYPHS, type GlyphKey } from "@/components/insights/insight-glyphs"

// Each tile is strictly two-tone: one background, one ink. Every pairing is
// checked at WCAG AA (4.5:1 or better) because body text sits in the ink too.
type Insight = {
  index: string
  hook: string
  body: string
  source: string
  hash: string
  bg: string
  ink: string
  glyph: GlyphKey
}

const INSIGHTS: Insight[] = [
  {
    index: "01",
    hook: "Targeting is solved. Creative is the leverage.",
    body: "Advantage+, Performance Max, broad by default. Anyone can target. NCSolutions and Nielsen put creative at 49% of incremental sales and targeting at 11%. Most marketing orgs invest in the reverse ratio.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#2B0F3A",
    ink: "#C6FF3D",
    glyph: "creative-leverage",
  },
  {
    index: "02",
    hook: "Retail media is the biggest new surface with the worst creative in it.",
    body: "Amazon, Walmart, Instacart, Kroger. The ad, the shelf and the till are the same system, so the job is disambiguation, not persuasion. Most brands upload a product cut-out and a headline written by whoever had the file open.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#FFD9DE",
    ink: "#B02314",
    glyph: "retail-shelf",
  },
  {
    index: "03",
    hook: "Owned systems beat rented ones.",
    body: "A tool someone else operates for you is a tool you cannot change. A system your team runs is a system that gets better every week. This is why every engagement ends in ownership.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#0E3B2C",
    ink: "#9BF2C9",
    glyph: "owned-rented",
  },
  {
    index: "04",
    hook: "Hard is not the same word as dead.",
    body: "DTC has been declared dead three times in six years while US e-commerce hit $1.234 trillion. When a channel gets called dead, look at the number it produced that year. Most declared-dead things are declared hard with a stronger adjective.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#FFF0A0",
    ink: "#1F3FD1",
    glyph: "hard-not-dead",
  },
  {
    index: "05",
    hook: "What breaks in an era is usually the money, not the model.",
    body: "Cheap ads, cheap capital, and 'we'll sort margin later' do not survive a rate cycle. That is not a channel dying, it is a subsidy ending. The channel is now a normal business that has to be good at things.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#0B1A3D",
    ink: "#FF8A3D",
    glyph: "subsidy-ending",
  },
  {
    index: "06",
    hook: "You can no longer win with one perfect ad.",
    body: "In 2012 the country was in four feeds and sent things to each other. That room is gone. Feeds are personalised at scale, so reach is now assembled from many small audiences. Creative volume is a structural requirement, not a fashion.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#D7F25C",
    ink: "#3D0B4F",
    glyph: "many-audiences",
  },
  {
    index: "07",
    hook: "Forty versions of one ad is still one ad.",
    body: "Fatigue is not solved by cutdowns. Four reasons to buy is four experiments. Forty aspect ratios is one experiment. Diversity of idea beats diversity of format.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#4A0E17",
    ink: "#D9B8FF",
    glyph: "forty-versions",
  },
  {
    index: "08",
    hook: "Not all your traffic is a person.",
    body: "Bot and crawler traffic is a meaningful share of the top of every funnel. Model it and price it out of the media plan. The waste is real and the fix is operational.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#BFE3FF",
    ink: "#9E1B12",
    glyph: "not-a-person",
  },
  {
    index: "09",
    hook: "Attribution is overrated. Watch the P&L.",
    body: "Last-click, MMM, MTA, incrementality tests. All useful. None of them decide the year. Cash into the business minus cash out of it does. Trust the bank statement.",
    source: "From the Playbook",
    hash: "seeing",
    bg: "#111111",
    ink: "#FF5A36",
    glyph: "watch-the-pnl",
  },
  {
    index: "10",
    hook: "The brief is the thing nobody edits. Fix that first.",
    body: "Every weak campaign we audit starts with a weak brief. The strategic noun is missing. The success measure is a vibe. The brand constraints are implicit. Half the studio's work is making sure the brief is the sharpest document in the room.",
    source: "From the studio",
    hash: "seeing",
    bg: "#0F5454",
    ink: "#FFC9A8",
    glyph: "the-brief",
  },
  {
    index: "11",
    hook: "Every brand will have an AI stack. The question is who owns it.",
    body: "The alternative to rolling your own is renting someone else's roadmap. We build systems inside the client stack so the IP, the data and the decisions stay with the team that answers for the number.",
    source: "From the studio",
    hash: "seeing",
    bg: "#2433E0",
    ink: "#FFD1E8",
    glyph: "who-owns-the-stack",
  },
  {
    index: "12",
    hook: "Modern marketing is engineering. Treat it like it.",
    body: "The team that ships campaigns is the team that ships software now. Version control, rollback, live monitoring, incident review. The vocabulary of operations applies to media as cleanly as it applies to product.",
    source: "From the studio",
    hash: "seeing",
    bg: "#FF9ACB",
    ink: "#0B3D20",
    glyph: "engineering",
  },
]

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 md:gap-6">
          {INSIGHTS.map((i) => (
            <InsightTile key={i.index} insight={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function InsightTile({ insight }: { insight: Insight }) {
  const Glyph = GLYPHS[insight.glyph]
  const vars = { "--bg": insight.bg, "--ink": insight.ink } as CSSProperties
  return (
    <Link
      href={`/playbook#${insight.hash}`}
      style={vars}
      className="group flex flex-col h-full p-6 md:p-7 bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors duration-500"
    >
      <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.25em] uppercase">
        <span className="tabular-nums">{insight.index}</span>
        <span>{insight.source}</span>
      </div>

      <div className="mt-8 h-[110px] md:h-[120px]">
        <Glyph />
      </div>

      <h3
        className="mt-8 font-semibold tracking-[-0.025em] leading-[1.05] [text-wrap:balance]"
        style={{ fontSize: "clamp(22px, 2.1vw, 32px)" }}
      >
        {insight.hook}
      </h3>

      <p className="mt-5 text-[14px] md:text-[15px] leading-[1.55] [text-wrap:pretty]">
        {insight.body}
      </p>

      <span className="mt-auto pt-7 inline-flex items-baseline gap-2 text-[10px] font-mono tracking-[0.25em] uppercase">
        Read the argument
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  )
}
