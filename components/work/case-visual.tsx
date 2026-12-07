import Image from "next/image"
import { caseIsGraphic, caseTone, caseUsesDuotone } from "@/lib/work-tones"

type Variant = "card" | "masthead" | "secondary" | "thumb"

const ASPECT: Record<Variant, string> = {
  card: "aspect-[4/5]",
  masthead: "aspect-[4/5]",
  secondary: "aspect-[4/3]",
  thumb: "aspect-[4/5]",
}

// Photo window inside the colour field, as insets (top right bottom left).
const FRAME: Record<Variant, string> = {
  card: "top-[12%] right-[12%] bottom-0 left-[12%]",
  masthead: "top-[9%] right-[10%] bottom-0 left-[14%]",
  secondary: "top-[12%] right-[8%] bottom-[12%] left-[8%]",
  thumb: "top-[10%] right-[10%] bottom-0 left-[10%]",
}

// Sheet window for screens and documents: square, hard-edged, inset.
const SHEET: Record<Variant, string> = {
  card: "top-[16%] right-[10%] bottom-[10%] left-[16%]",
  masthead: "top-[14%] right-[9%] bottom-[9%] left-[17%]",
  secondary: "top-[10%] right-[9%] bottom-[12%] left-[7%]",
  thumb: "top-[14%] right-[10%] bottom-[10%] left-[14%]",
}

const SHAPE: Record<Variant, string> = {
  card: "rounded-t-full",
  masthead: "rounded-t-full",
  secondary: "rounded-full",
  thumb: "rounded-t-full",
}

function hexToRgb(hex: string) {
  const h = hex.replace("#", "")
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255)
}

function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/**
 * Duotone case image on its palette colour field. Grayscale photo mapped
 * from the pair's darker colour (shadows) to its lighter colour
 * (highlights), arch-masked, with an offset ink arch and a large client
 * initial behind it. Hovering the visual, or any ancestor with `group`,
 * reveals the full-colour photo.
 */
export function CaseVisual({
  src,
  alt,
  slug,
  variant = "card",
  position,
  secondarySrc,
  mark,
  sizes,
  priority,
  aspectClassName,
  frameClassName,
  className = "",
}: {
  src?: string
  alt: string
  slug: string
  variant?: Variant
  position?: string
  secondarySrc?: string
  /** Glyph behind the photo. Defaults to the first letter of `alt`. */
  mark?: string
  sizes?: string
  priority?: boolean
  /** Override the box aspect, e.g. responsive "aspect-[4/5] md:aspect-[16/9]". */
  aspectClassName?: string
  /** Override the photo window insets to match a custom aspect. */
  frameClassName?: string
  className?: string
}) {
  const tone = caseTone(slug)
  const duotone = caseUsesDuotone(slug)
  const [dark, light] =
    luminance(tone.bg) < luminance(tone.ink) ? [tone.bg, tone.ink] : [tone.ink, tone.bg]
  const d = hexToRgb(dark)
  const l = hexToRgb(light)
  const filterId = `cv-duo-${slug}`
  const glyph = (mark ?? alt.trim().charAt(0)).toUpperCase()
  const frame = frameClassName ?? FRAME[variant]
  const shape = SHAPE[variant]
  const showGlyph = variant !== "secondary"
  const imgSizes = sizes ?? (variant === "thumb" ? "160px" : "(max-width: 768px) 90vw, 560px")

  // Scroll parallax on work-grid cards. The grid sets --p (-1 to 1) on each card
  // as it crosses the viewport; the photo drifts inside its frame (with bleed so
  // no edge shows) and the glyph drifts the other way. Other variants stay still.
  const parallax = variant === "card"
  const bleed = (children: React.ReactNode) =>
    parallax ? (
      <div
        className="absolute inset-x-0 -top-[11%] -bottom-[11%] will-change-transform"
        style={{ transform: "translate3d(0, calc(var(--p, 0) * 8%), 0)" }}
      >
        {children}
      </div>
    ) : (
      children
    )
  const glyphStyle = parallax ? { transform: "translate3d(0, calc(var(--p, 0) * -36px), 0)" } : undefined

  const photo = (filtered: boolean) =>
    src ? (
      <Image
        src={src}
        alt={filtered ? alt : ""}
        aria-hidden={filtered ? undefined : true}
        fill
        sizes={imgSizes}
        priority={priority}
        quality={90}
        className={`object-cover ${
          filtered
            ? "transition-opacity duration-700 ease-out group-hover:opacity-0 group-hover/cv:opacity-0 motion-reduce:transition-none"
            : ""
        }`}
        style={{
          objectPosition: position ?? "center",
          filter: filtered ? `url(#${filterId})` : undefined,
        }}
      />
    ) : null

  if (caseIsGraphic(slug) && src) {
    const sheet = SHEET[variant]
    return (
      <div
        className={`group/cv relative w-full overflow-hidden ${aspectClassName ?? ASPECT[variant]} ${className}`}
        style={{ backgroundColor: tone.bg }}
      >
        {showGlyph ? (
          <span
            aria-hidden
            className="absolute -left-[0.04em] -top-[0.12em] font-semibold leading-none tracking-[-0.06em] select-none will-change-transform"
            style={{ color: tone.ink, fontSize: variant === "thumb" ? "120px" : "clamp(140px, 22vw, 360px)", ...glyphStyle }}
          >
            {glyph}
          </span>
        ) : null}
        {/* Offset ink block gives the sheet a hard edge */}
        <div
          aria-hidden
          className={`absolute ${sheet} translate-x-[4%] translate-y-[4%] transition-transform duration-700 ease-out group-hover:translate-x-[2.5%] group-hover:translate-y-[2.5%] group-hover/cv:translate-x-[2.5%] group-hover/cv:translate-y-[2.5%] motion-reduce:transition-none`}
          style={{ backgroundColor: tone.ink }}
        />
        <div
          className={`absolute ${sheet} overflow-hidden bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]`}
        >
          {/* No parallax bleed here: graphic sheets carry type to the edge, and bleed would crop it. */}
          <Image
            src={src}
            alt={alt}
            fill
            sizes={imgSizes}
            priority={priority}
            quality={90}
            className="object-cover"
            style={{ objectPosition: position ?? "center top" }}
          />
        </div>
      </div>
    )
  }

  return (
    <div
      className={`group/cv relative w-full overflow-hidden ${aspectClassName ?? ASPECT[variant]} ${className}`}
      style={{ backgroundColor: tone.bg }}
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={`${d[0]} ${l[0]}`} />
            <feFuncG type="table" tableValues={`${d[1]} ${l[1]}`} />
            <feFuncB type="table" tableValues={`${d[2]} ${l[2]}`} />
          </feComponentTransfer>
        </filter>
      </svg>

      {showGlyph ? (
        <span
          aria-hidden
          className="absolute -left-[0.04em] -top-[0.12em] font-semibold leading-none tracking-[-0.06em] select-none will-change-transform"
          style={{
            color: tone.ink,
            fontSize: variant === "thumb" ? "120px" : "clamp(140px, 22vw, 360px)",
            ...glyphStyle,
          }}
        >
          {glyph}
        </span>
      ) : null}

      {/* Offset ink arch gives the photo an edge on fields that match its tones */}
      <div
        aria-hidden
        className={`absolute ${frame} ${shape} translate-x-[5%] translate-y-[3%] transition-transform duration-700 ease-out group-hover:translate-x-[3%] group-hover/cv:translate-x-[3%] motion-reduce:transition-none`}
        style={{ backgroundColor: tone.ink }}
      />

      <div className={`absolute ${frame} ${shape} overflow-hidden`} style={{ backgroundColor: dark }}>
        {bleed(
          <>
            {photo(false)}
            {duotone ? photo(true) : null}
          </>,
        )}
        {!src ? (
          <span
            className="absolute inset-0 flex items-end p-4 text-[14px] font-medium"
            style={{ color: light }}
          >
            {alt}
          </span>
        ) : null}
      </div>

      {secondarySrc && variant === "masthead" ? (
        <div
          className="absolute left-[4%] bottom-[5%] w-[38%] aspect-square rounded-full overflow-hidden"
          style={{ boxShadow: `0 0 0 6px ${tone.bg}`, backgroundColor: dark }}
        >
          <Image
            src={secondarySrc}
            alt=""
            aria-hidden
            fill
            sizes="220px"
            quality={90}
            className="object-cover"
          />
          <Image
            src={secondarySrc}
            alt=""
            aria-hidden
            fill
            sizes="220px"
            quality={90}
            className={`object-cover transition-opacity duration-700 ease-out group-hover:opacity-0 group-hover/cv:opacity-0 motion-reduce:transition-none ${duotone ? "" : "hidden"}`}
            style={{ filter: `url(#${filterId})` }}
          />
        </div>
      ) : null}
    </div>
  )
}
