"use client"

import { ArrowRight, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { openContactModal } from "@/components/ui/contact-modal"
import { TONES, type Tone } from "@/lib/palette"

// Each page owns a palette pair; the active and hovered segment fills with it.
const NAV_ITEMS: { label: string; href: string; tone: Tone }[] = [
  { label: "Home", href: "/", tone: TONES.oxbloodLilac },
  { label: "Work", href: "/work", tone: TONES.navyOrange },
  { label: "Services", href: "/services", tone: TONES.forestMint },
  { label: "Studio", href: "/studio", tone: TONES.aubergineLime },
  { label: "Insights", href: "/insights", tone: TONES.pinkTomato },
]

const CTA = TONES.cobaltPink

// "2pt" plus two points: the wordmark, set inside the bar.
function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="Two Point Technologies home"
      className="flex items-center gap-2 px-5 h-full text-[18px] font-semibold tracking-[-0.04em] text-[var(--2pt-black)]"
    >
      2pt
      <span aria-hidden className="flex gap-[3px] translate-y-[1px]">
        <span className="w-[6px] h-[6px]" style={{ backgroundColor: CTA.bg }} />
        <span className="w-[6px] h-[6px]" style={{ backgroundColor: TONES.pinkTomato.ink }} />
      </span>
    </Link>
  )
}

export function FloatingNav(_props: { forceDark?: boolean } = {}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`)

  return (
    <>
      {/* One continuous bar: wordmark, segments, CTA. */}
      <div aria-label="Primary" role="navigation" className="fixed inset-x-0 top-0 z-50 pointer-events-none">
        <div className="max-w-[1600px] mx-auto px-4 md:px-12 lg:px-16 pt-4 md:pt-5">
          <div className="pointer-events-auto flex items-stretch h-11 bg-[var(--2pt-white)] border border-[var(--2pt-black)]/15">
            <Wordmark />

            <ul className="hidden lg:flex flex-1 justify-center border-l border-[var(--2pt-black)]/15">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href)
                return (
                  <li key={item.href} className="flex border-r border-[var(--2pt-black)]/15 first:border-l-0">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="nav-seg flex items-center px-6 text-[11px] font-mono tracking-[0.18em] uppercase transition-colors duration-300"
                      style={
                        {
                          "--seg-bg": item.tone.bg,
                          "--seg-ink": item.tone.ink,
                          ...(active ? { backgroundColor: item.tone.bg, color: item.tone.ink } : {}),
                        } as React.CSSProperties
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="flex-1 lg:hidden" />

            <button
              type="button"
              onClick={() => openContactModal()}
              className="hidden lg:inline-flex group items-center gap-2 px-6 border-l border-[var(--2pt-black)]/15"
              style={{ backgroundColor: CTA.bg, color: CTA.ink }}
            >
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase">Let&rsquo;s talk</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 border-l border-[var(--2pt-black)]/15"
              style={{ backgroundColor: CTA.bg, color: CTA.ink }}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Phone and tablet: colour-band sheet attached under the bar. */}
          <div
            className={`lg:hidden md:ml-auto md:w-[380px] origin-top transition-[opacity,transform] duration-300 ease-out ${
              menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
            }`}
            aria-hidden={!menuOpen}
          >
            <nav className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-5 h-16 text-[24px] font-semibold tracking-[-0.02em]"
                    style={{ backgroundColor: item.tone.bg, color: item.tone.ink }}
                  >
                    {item.label}
                    <span className="text-[10px] font-mono tracking-[0.25em] uppercase opacity-70">
                      {active ? "You are here" : <ArrowRight className="w-5 h-5" />}
                    </span>
                  </Link>
                )
              })}
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false)
                  openContactModal()
                }}
                className="flex items-center justify-between px-5 h-16 text-[24px] font-semibold tracking-[-0.02em]"
                style={{ backgroundColor: CTA.bg, color: CTA.ink }}
              >
                Let&rsquo;s talk
                <ArrowRight className="w-5 h-5" />
              </button>
            </nav>
          </div>
        </div>
        <style>{`
          .nav-seg:not([aria-current="page"]) { color: rgba(10,10,10,0.65); }
          .nav-seg:not([aria-current="page"]):hover { background-color: var(--seg-bg); color: var(--seg-ink); }
        `}</style>
      </div>
    </>
  )
}
