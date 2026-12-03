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

function Logo() {
  return (
    <Link
      href="/"
      aria-label="Two Point Technologies home"
      className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 bg-[var(--2pt-white)] border border-[var(--2pt-black)]/15 text-[16px] font-semibold italic tracking-tight text-[var(--2pt-black)]"
    >
      2pt
      <span className="inline-block w-1 h-1 translate-y-[-6px] ml-px" style={{ backgroundColor: CTA.bg }} />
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
      {/* Desktop: logo, segmented bar, CTA. Square edges, no blur. */}
      <div aria-label="Primary" role="navigation" className="hidden lg:block pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="relative max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 pt-5 flex items-center justify-between">
          <Logo />

          <nav className="pointer-events-auto absolute left-1/2 -translate-x-1/2 top-5">
            <ul className="flex h-10 bg-[var(--2pt-white)] border border-[var(--2pt-black)]/15 divide-x divide-[var(--2pt-black)]/15">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href)
                return (
                  <li key={item.href} className="flex">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="nav-seg flex items-center px-5 text-[11px] font-mono tracking-[0.18em] uppercase transition-colors duration-300"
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
          </nav>

          <button
            type="button"
            onClick={() => openContactModal()}
            className="pointer-events-auto group inline-flex items-center gap-2 px-5 h-10 transition-transform duration-300 hover:-translate-y-0.5"
            style={{ backgroundColor: CTA.bg, color: CTA.ink }}
          >
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase">Let&rsquo;s talk</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>
        </div>
        <style>{`
          .nav-seg:not([aria-current="page"]) { color: rgba(10,10,10,0.65); }
          .nav-seg:not([aria-current="page"]):hover { background-color: var(--seg-bg); color: var(--seg-ink); }
        `}</style>
      </div>

      {/* Phone and tablet: logo, square menu button, colour-band sheet. */}
      <div className="lg:hidden fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 md:px-8 pt-4 md:pt-5">
        <Logo />
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center w-10 h-10"
          style={{ backgroundColor: CTA.bg, color: CTA.ink }}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div
        className={`lg:hidden fixed inset-x-0 top-16 md:top-[72px] z-40 origin-top transition-[opacity,transform] duration-300 ease-out ${
          menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="mx-5 md:mx-8 md:ml-auto md:w-[380px] flex flex-col">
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
    </>
  )
}
