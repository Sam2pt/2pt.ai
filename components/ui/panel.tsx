import type { ReactNode } from "react"

/**
 * Panel — a framed system container.
 *
 * Shared Windows-95-meets-Linear aesthetic for the /work and /services
 * pages: sharp 1px border, off-white panel on the off-white canvas,
 * no shadow, no rounded corners, flat flat flat. Each panel can carry a
 * mono "title bar" header so the page reads like a system surface, not
 * a Squarespace template.
 */

export function Panel({
  titleBar,
  footer,
  children,
  className = "",
  hoverable = false,
  as: As = "div",
}: {
  titleBar?: ReactNode
  footer?: ReactNode
  children?: ReactNode
  className?: string
  hoverable?: boolean
  as?: React.ElementType
}) {
  const base =
    "relative block bg-[var(--2pt-white)] border border-[var(--2pt-black)]/12 transition-colors duration-500"
  const hover = hoverable
    ? "group hover:border-[var(--2pt-green)]"
    : ""
  return (
    <As className={`${base} ${hover} ${className}`}>
      {titleBar ? (
        <div className="flex items-center justify-between gap-3 px-4 h-8 border-b border-[var(--2pt-black)]/10 bg-[var(--2pt-offwhite)]/60">
          {titleBar}
        </div>
      ) : null}
      {children}
      {footer ? (
        <div className="border-t border-[var(--2pt-black)]/10 px-4 h-10 flex items-center justify-between gap-3">
          {footer}
        </div>
      ) : null}
    </As>
  )
}

/** Mono system label used inside Panel titleBars. */
export function PanelLabel({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`text-[10px] font-mono tracking-[0.22em] uppercase text-[var(--2pt-black)]/55 ${className}`}
    >
      {children}
    </span>
  )
}
