"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { openContactModal } from "@/components/ui/contact-modal"
import { TONES, type Tone } from "@/lib/palette"

// Each page owns a palette pair, shown only as a small swatch when active.
const NAV_ITEMS: { label: string; href: string; tone: Tone }[] = [
  { label: "Home", href: "/", tone: TONES.oxbloodLilac },
  { label: "Work", href: "/work", tone: TONES.navyOrange },
  { label: "Services", href: "/services", tone: TONES.forestMint },
  { label: "Studio", href: "/studio", tone: TONES.aubergineLime },
  { label: "Insights", href: "/insights", tone: TONES.pinkTomato },
]

const CTA = { bg: "#E5233C", ink: "#FFFFFF" }

export function FloatingNav(_props: { forceDark?: boolean } = {}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`)

  return (
    <div aria-label="Primary" role="navigation" className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 lg:px-16 pt-3 md:pt-4">
        <div className="pointer-events-auto flex items-center justify-between h-12 pl-2.5 pr-2 bg-white/80 backdrop-blur-md border border-[var(--2pt-black)]/[0.08]">
          <Link href="/" aria-label="Two Point Technologies home" className="block w-7 h-7 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/2pt-box-black.svg" alt="2pt" className="block w-full h-full" />
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-2 text-[13px] tracking-[-0.005em] transition-colors duration-300 ${
                      active ? "text-[var(--2pt-black)]" : "text-[var(--2pt-black)]/55 hover:text-[var(--2pt-black)]"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`w-[6px] h-[6px] transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}
                      style={{ backgroundColor: item.tone.bg }}
                    />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={() => openContactModal()}
            className="hidden lg:inline-flex group items-center gap-1.5 h-8 px-3.5 text-[13px] transition-opacity duration-300 hover:opacity-90"
            style={{ backgroundColor: CTA.bg, color: CTA.ink }}
          >
            Let&rsquo;s talk
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="lg:hidden h-8 px-3 text-[13px] text-[var(--2pt-black)] border border-[var(--2pt-black)]/15"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Phone and tablet: a quiet panel under the bar. */}
        <div
          className={`lg:hidden md:ml-auto md:w-[360px] mt-2 origin-top transition-[opacity,transform] duration-300 ease-out ${
            menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
          }`}
          aria-hidden={!menuOpen}
        >
          <nav className="bg-white border border-[var(--2pt-black)]/[0.08] p-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-3 h-12 text-[20px] font-medium tracking-[-0.02em] text-[var(--2pt-black)] border-b border-[var(--2pt-black)]/[0.06] last-of-type:border-b-0"
                >
                  <span aria-hidden className="w-2 h-2" style={{ backgroundColor: item.tone.bg }} />
                  {item.label}
                  {active ? (
                    <span className="ml-auto text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
                      Here
                    </span>
                  ) : null}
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
              className="mt-2 w-full flex items-center justify-between px-3 h-11 text-[15px]"
              style={{ backgroundColor: CTA.bg, color: CTA.ink }}
            >
              Let&rsquo;s talk
              <ArrowRight className="w-4 h-4" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  )
}
