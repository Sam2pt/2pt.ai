import type { ReactElement, ReactNode } from "react"

// Flat two-tone glyphs. Every mark uses currentColor so the tile's ink
// colour drives them and a hover inversion swaps them for free.

const VB = "0 0 240 120"

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg
      viewBox={VB}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMinYMid meet"
      className="w-full h-full"
      fill="none"
      stroke="currentColor"
    >
      {children}
    </svg>
  )
}

const mono = { fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }

function CreativeLeverage() {
  return (
    <Frame label="Creative drives 49 percent of incremental sales, targeting 11 percent">
      <rect x="0" y="22" width={49 * 4.4} height="30" fill="currentColor" stroke="none" />
      <rect x="0" y="74" width={11 * 4.4} height="30" fill="currentColor" stroke="none" />
      <text x="0" y="14" fontSize="10" fill="currentColor" stroke="none" style={mono}>CREATIVE 49%</text>
      <text x="58" y="94" fontSize="10" fill="currentColor" stroke="none" style={mono}>TARGETING 11%</text>
    </Frame>
  )
}

function RetailShelf() {
  const cells: ReactElement[] = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 10; c++) {
      const hit = r === 2 && c === 6
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={c * 24 + 1}
          y={r * 30 + 1}
          width="18"
          height="24"
          strokeWidth="1.5"
          fill={hit ? "currentColor" : "none"}
        />,
      )
    }
  }
  return <Frame label="A shelf of identical products with one that stands out">{cells}</Frame>
}

function OwnedRented() {
  return (
    <Frame label="A rented system drawn as a dashed outline beside an owned system drawn solid">
      <circle cx="58" cy="60" r="50" strokeWidth="2" strokeDasharray="6 6" />
      <circle cx="176" cy="60" r="50" fill="currentColor" stroke="none" />
      <text x="58" y="64" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" style={mono}>RENTED</text>
    </Frame>
  )
}

function HardNotDead() {
  const pts = "0,112 30,104 60,98 90,84 120,76 150,58 180,44 210,26 240,8"
  const deaths = [
    [60, 98],
    [120, 76],
    [180, 44],
  ]
  return (
    <Frame label="US e-commerce rising year on year past three declarations of death">
      <polyline points={pts} strokeWidth="3" strokeLinejoin="round" />
      {deaths.map(([x, y]) => (
        <g key={x} strokeWidth="2.5">
          <line x1={x - 8} y1={y - 22} x2={x + 8} y2={y - 6} />
          <line x1={x + 8} y1={y - 22} x2={x - 8} y2={y - 6} />
        </g>
      ))}
      <text x="240" y="118" fontSize="10" textAnchor="end" fill="currentColor" stroke="none" style={mono}>$1.234T</text>
    </Frame>
  )
}

function SubsidyEnding() {
  return (
    <Frame label="A subsidy line dropping in steps to a lower, level baseline">
      <polyline
        points="0,14 70,14 70,46 120,46 120,82 240,82"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      <rect x="120" y="82" width="120" height="38" fill="currentColor" stroke="none" />
      <text x="0" y="32" fontSize="10" fill="currentColor" stroke="none" style={mono}>CHEAP MONEY</text>
    </Frame>
  )
}

function ManyAudiences() {
  const dots: ReactElement[] = []
  const sizes = [3, 5, 8, 4, 6, 10, 3, 7, 5, 9, 4, 6]
  let i = 0
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 10; c++) {
      const s = sizes[i++ % sizes.length]
      dots.push(<circle key={`${r}-${c}`} cx={c * 24 + 12} cy={r * 30 + 15} r={s} fill="currentColor" stroke="none" />)
    }
  }
  return <Frame label="Reach assembled from many small audiences of different sizes">{dots}</Frame>
}

function FortyVersions() {
  const rects: ReactElement[] = []
  for (let n = 0; n < 40; n++) {
    rects.push(
      <rect key={n} x={n * 3.6} y={n * 1.4} width="92" height="62" strokeWidth="1" fill="none" />,
    )
  }
  return (
    <Frame label="Forty overlapping copies of the same rectangle">
      {rects}
      <rect x={39 * 3.6} y={39 * 1.4} width="92" height="62" fill="currentColor" stroke="none" />
    </Frame>
  )
}

function NotAPerson() {
  const marks: ReactElement[] = []
  const bots = new Set([2, 7, 11, 13, 18, 22, 25, 29, 31, 36, 38, 40, 44, 47])
  let i = 0
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 12; c++) {
      const x = c * 20 + 10
      const y = r * 30 + 15
      marks.push(
        bots.has(i) ? (
          <rect key={i} x={x - 6} y={y - 6} width="12" height="12" strokeWidth="1.5" />
        ) : (
          <circle key={i} cx={x} cy={y} r="6" fill="currentColor" stroke="none" />
        ),
      )
      i++
    }
  }
  return <Frame label="Visitors drawn as dots with bots drawn as hollow squares">{marks}</Frame>
}

function WatchThePnl() {
  return (
    <Frame label="Tangled attribution curves beside one straight cash line">
      <g strokeWidth="1.2" strokeDasharray="3 4">
        <path d="M0 90 C 40 10, 80 110, 120 40 S 200 100, 240 30" />
        <path d="M0 30 C 50 100, 90 0, 140 80 S 210 20, 240 90" />
        <path d="M0 60 C 30 120, 100 20, 150 60 S 220 110, 240 60" />
      </g>
      <line x1="0" y1="112" x2="240" y2="12" strokeWidth="4" />
    </Frame>
  )
}

function TheBrief() {
  const widths = [150, 172, 120, 164, 90]
  return (
    <Frame label="A brief document with one line marked as the edit that matters">
      <rect x="1" y="1" width="200" height="118" strokeWidth="2" />
      {widths.map((w, i) =>
        i === 2 ? (
          <rect key={i} x="16" y={18 + i * 20} width={w} height="10" fill="currentColor" stroke="none" />
        ) : (
          <line key={i} x1="16" y1={23 + i * 20} x2={16 + w} y2={23 + i * 20} strokeWidth="2" />
        ),
      )}
      <line x1="214" y1="58" x2="238" y2="58" strokeWidth="2" />
      <polyline points="228,50 238,58 228,66" strokeWidth="2" />
    </Frame>
  )
}

function WhoOwnsTheStack() {
  return (
    <Frame label="A stack of layers with the top layer marked as owned">
      <rect x="1" y="92" width="238" height="22" strokeWidth="2" />
      <rect x="21" y="64" width="198" height="22" strokeWidth="2" />
      <rect x="41" y="36" width="158" height="22" strokeWidth="2" />
      <rect x="61" y="8" width="118" height="22" fill="currentColor" stroke="none" />
    </Frame>
  )
}

function Engineering() {
  return (
    <Frame label="A version control branch splitting from a main line and merging back">
      <line x1="0" y1="80" x2="240" y2="80" strokeWidth="3" />
      <path d="M60 80 C 80 80, 80 30, 110 30 L 150 30 C 180 30, 180 80, 200 80" strokeWidth="3" />
      {[20, 60, 200, 230].map((x) => (
        <circle key={x} cx={x} cy="80" r="8" fill="currentColor" stroke="none" />
      ))}
      {[110, 150].map((x) => (
        <circle key={x} cx={x} cy="30" r="8" strokeWidth="3" />
      ))}
    </Frame>
  )
}

export const GLYPHS = {
  "creative-leverage": CreativeLeverage,
  "retail-shelf": RetailShelf,
  "owned-rented": OwnedRented,
  "hard-not-dead": HardNotDead,
  "subsidy-ending": SubsidyEnding,
  "many-audiences": ManyAudiences,
  "forty-versions": FortyVersions,
  "not-a-person": NotAPerson,
  "watch-the-pnl": WatchThePnl,
  "the-brief": TheBrief,
  "who-owns-the-stack": WhoOwnsTheStack,
  engineering: Engineering,
} as const

export type GlyphKey = keyof typeof GLYPHS
