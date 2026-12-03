/**
 * PosterTile — reusable editorial placeholder for case + service tiles.
 *
 * We do not have a photography library yet. This tile renders as a bold,
 * atmospheric graphic per accent — not a photo, but not an empty box. The
 * composition follows BRAND.md §9: one bold move, two or three primitives,
 * exactly one green (or accent) statement, canvas filled edge to edge.
 *
 * When real imagery lands under /public/images/{area}/{slug}.{ext}, pass
 * `imageSrc` and the component renders the photograph with a subtle
 * duotone wash instead of the SVG composition.
 */

import Image from "next/image"

type Accent = "green" | "cyan" | "violet" | "amber" | "rose" | "slate"

const ACCENTS: Record<
  Accent,
  { ink: string; fill: string; soft: string; canvas: string; bg: string }
> = {
  green: {
    ink: "rgba(74,222,128,0.9)",
    fill: "rgba(74,222,128,0.65)",
    soft: "rgba(74,222,128,0.14)",
    canvas: "#0F1511",
    bg: "radial-gradient(120% 90% at 30% 10%, #1b2a20 0%, #0F1511 65%)",
  },
  cyan: {
    ink: "rgba(103,232,249,0.9)",
    fill: "rgba(34,211,238,0.6)",
    soft: "rgba(34,211,238,0.14)",
    canvas: "#0B1518",
    bg: "radial-gradient(120% 90% at 30% 10%, #0f2630 0%, #0B1518 65%)",
  },
  violet: {
    ink: "rgba(196,181,253,0.9)",
    fill: "rgba(167,139,250,0.6)",
    soft: "rgba(167,139,250,0.14)",
    canvas: "#120F1C",
    bg: "radial-gradient(120% 90% at 30% 10%, #221c38 0%, #120F1C 65%)",
  },
  amber: {
    ink: "rgba(253,186,116,0.9)",
    fill: "rgba(251,146,60,0.6)",
    soft: "rgba(251,146,60,0.14)",
    canvas: "#1A0F08",
    bg: "radial-gradient(120% 90% at 30% 10%, #2e1a0e 0%, #1A0F08 65%)",
  },
  rose: {
    ink: "rgba(253,164,175,0.9)",
    fill: "rgba(244,114,182,0.55)",
    soft: "rgba(244,114,182,0.12)",
    canvas: "#1a0d13",
    bg: "radial-gradient(120% 90% at 30% 10%, #2b1420 0%, #1a0d13 65%)",
  },
  slate: {
    ink: "rgba(203,213,225,0.9)",
    fill: "rgba(148,163,184,0.55)",
    soft: "rgba(148,163,184,0.14)",
    canvas: "#0C1116",
    bg: "radial-gradient(120% 90% at 30% 10%, #171e26 0%, #0C1116 65%)",
  },
}

type Primitive = "orb" | "arc" | "mesh" | "spire" | "contour" | "wedge"

export function PosterTile({
  accent,
  primitive = "orb",
  imageSrc,
  imageAlt,
  imagePosition,
  label,
  aspect = "4/5",
  index,
  className = "",
}: {
  accent: Accent
  primitive?: Primitive
  imageSrc?: string
  imageAlt?: string
  imagePosition?: string
  label?: string
  aspect?: "4/5" | "1/1" | "16/9" | "3/4" | "5/4"
  index?: string
  className?: string
}) {
  const p = ACCENTS[accent]

  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        aspectRatio: aspect,
        background: p.bg,
        backgroundColor: p.canvas,
      }}
    >
      {/* Real photography path */}
      {imageSrc ? (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt ?? label ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            style={{ objectPosition: imagePosition ?? "center" }}
          />
          {/* Subtle canvas wash to unify photography with dark system */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0) 55%, rgba(10,10,10,0.55) 100%)",
            }}
          />
        </>
      ) : (
        <SVGComposition primitive={primitive} palette={p} />
      )}

      {/* Micro-grid overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Index marker */}
      {index ? (
        <span className="absolute top-4 left-4 text-[10px] font-mono tabular-nums tracking-[0.3em] text-white/55">
          {index}
        </span>
      ) : null}

      {/* Label */}
      {label ? (
        <span className="absolute bottom-4 left-4 text-[10px] font-mono tracking-[0.3em] uppercase text-white/70">
          {label}
        </span>
      ) : null}
    </div>
  )
}

function SVGComposition({
  primitive,
  palette,
}: {
  primitive: Primitive
  palette: (typeof ACCENTS)[Accent]
}) {
  switch (primitive) {
    case "orb":
      return (
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <radialGradient id="g-orb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={palette.ink} stopOpacity="1" />
              <stop offset="100%" stopColor={palette.ink} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="260" r="160" fill="url(#g-orb)" />
          <circle
            cx="200"
            cy="260"
            r="200"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
          />
          <circle
            cx="200"
            cy="260"
            r="240"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
          />
        </svg>
      )
    case "arc":
      return (
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="g-arc" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor={palette.fill} stopOpacity="0.1" />
              <stop offset="100%" stopColor={palette.ink} stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M -20 460 Q 200 100 420 460 Z"
            fill="url(#g-arc)"
          />
          <path
            d="M -20 460 Q 200 100 420 460"
            fill="none"
            stroke={palette.ink}
            strokeOpacity="0.5"
          />
        </svg>
      )
    case "mesh":
      return (
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          {Array.from({ length: 7 }).map((_, i) => {
            const cx = 60 + ((i * 55) % 320)
            const cy = 100 + Math.floor(i / 2) * 110
            const r = 20 + (i % 3) * 8
            const highlight = i === 2
            return (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={highlight ? palette.ink : "rgba(255,255,255,0.08)"}
                />
                {i < 6 ? (
                  <line
                    x1={cx}
                    y1={cy}
                    x2={60 + (((i + 1) * 55) % 320)}
                    y2={100 + Math.floor((i + 1) / 2) * 110}
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />
                ) : null}
              </g>
            )
          })}
        </svg>
      )
    case "spire":
      return (
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="g-sp" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor={palette.ink} stopOpacity="0" />
              <stop offset="100%" stopColor={palette.ink} stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <rect
            x="190"
            y="40"
            width="20"
            height="440"
            fill="url(#g-sp)"
          />
          <rect
            x="130"
            y="150"
            width="4"
            height="330"
            fill="rgba(255,255,255,0.1)"
          />
          <rect
            x="260"
            y="110"
            width="4"
            height="370"
            fill="rgba(255,255,255,0.1)"
          />
          <rect
            x="80"
            y="220"
            width="2"
            height="260"
            fill="rgba(255,255,255,0.08)"
          />
          <rect
            x="320"
            y="200"
            width="2"
            height="280"
            fill="rgba(255,255,255,0.08)"
          />
        </svg>
      )
    case "contour":
      return (
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const cy = 120 + i * 40
            const ry = 26 + i * 6
            return (
              <ellipse
                key={i}
                cx="200"
                cy={cy}
                rx="220"
                ry={ry}
                fill="none"
                stroke={i === 2 ? palette.ink : "rgba(255,255,255,0.08)"}
                strokeWidth={i === 2 ? "1.5" : "1"}
              />
            )
          })}
        </svg>
      )
    case "wedge":
    default:
      return (
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="g-wd" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor={palette.ink} stopOpacity="0.85" />
              <stop offset="100%" stopColor={palette.ink} stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M -20 500 L -20 320 L 420 60 L 420 500 Z" fill="url(#g-wd)" />
          <line
            x1="-20"
            y1="320"
            x2="420"
            y2="60"
            stroke={palette.ink}
            strokeOpacity="0.5"
          />
        </svg>
      )
  }
}
