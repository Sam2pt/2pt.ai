"use client"

import { ArrowRight, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { openContactModal } from "@/components/ui/contact-modal"

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Insights", href: "/insights" },
] as const

/**
 * FloatingNav — Molecular Sound-style three-piece floating chrome.
 *
 *   top-left   → the 2pt wordmark
 *   top-centre → a rounded pill with the primary nav links
 *   top-right  → a CTA pill ("Let's talk") that opens the contact modal
 *
 * Fixed positioning, backdrop-blur, light on the light canvas. No
 * scroll-aware palette swap any more — the site is light-canvas end
 * to end since the billboard/dark hero was replaced.
 *
 * Mobile: a single floating burger that opens a full-screen sheet.
 * The marketing homepage still hands the mobile viewport to the
 * DeployConsole stack, so the burger is hidden there.
 */
export function FloatingNav(_props: { forceDark?: boolean } = {}) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const showMobile = !isHome

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname?.startsWith(`${href}/`)

  return (
    <>
      {/* Desktop — three fixed floating pieces */}
      <div
        aria-label="Primary"
        role="navigation"
        className="hidden md:block pointer-events-none fixed inset-x-0 top-0 z-50"
      >
        <div className="relative max-w-[1600px] mx-auto px-6 md:px-8 pt-5">
          {/* Logo — top left */}
          <Link
            href="/"
            className="pointer-events-auto absolute left-6 md:left-8 top-5 inline-flex items-center gap-2 text-[22px] font-semibold italic tracking-tight text-[var(--2pt-black)] hover:text-[var(--2pt-green)] transition-colors duration-500"
            aria-label="Two Point Technologies — home"
          >
            2pt
            <span className="inline-block w-1 h-1 rounded-full bg-[var(--2pt-green)] translate-y-[-6px]" />
          </Link>

          {/* Pill nav — centered */}
          <nav className="pointer-events-auto flex justify-center">
            <div
              className="inline-flex items-center gap-0.5 px-2 py-1.5 rounded-full backdrop-blur-xl"
              style={{
                backgroundColor: "rgba(255,255,255,0.72)",
                border: "1px solid rgba(10,10,10,0.07)",
                boxShadow:
                  "0 1px 0 rgba(255,255,255,0.6) inset, 0 8px 28px -14px rgba(10,10,10,0.18), 0 1px 2px rgba(10,10,10,0.04)",
              }}
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group relative px-4 py-2 rounded-full text-[11px] font-mono tracking-[0.18em] uppercase transition-colors duration-500 ${
                      active
                        ? "text-[var(--2pt-black)] bg-[var(--2pt-black)]/5"
                        : "text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] hover:bg-[var(--2pt-black)]/[0.035]"
                    }`}
                  >
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span
                        className={`w-1 h-1 rounded-full bg-[var(--2pt-green)] transition-opacity duration-500 ${
                          active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                      />
                      {item.label}
                    </span>
                  </Link>
                )
              })}
              <button
                type="button"
                onClick={() => openContactModal()}
                className="ml-1 px-4 py-2 rounded-full text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] hover:bg-[var(--2pt-black)]/[0.035] transition-colors duration-500"
              >
                Talk
              </button>
            </div>
          </nav>

          {/* CTA — top right */}
          <button
            type="button"
            onClick={() => openContactModal()}
            className="pointer-events-auto group absolute right-6 md:right-8 top-5 inline-flex items-center gap-2 px-5 h-10 rounded-full bg-[var(--2pt-black)] text-[var(--2pt-white)] hover:bg-[var(--2pt-green)] hover:text-[var(--2pt-black)] transition-colors duration-500"
            style={{
              boxShadow:
                "0 8px 28px -14px rgba(10,10,10,0.3), 0 1px 2px rgba(10,10,10,0.08)",
            }}
          >
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase">
              Let&rsquo;s talk
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-500" />
          </button>
        </div>
      </div>

      {/* Mobile — single floating burger */}
      {showMobile ? (
        <>
          <div className="md:hidden fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 pt-4">
            <Link
              href="/"
              className="text-[20px] font-semibold italic tracking-tight text-[var(--2pt-black)]"
            >
              2pt
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--2pt-black)] text-[var(--2pt-white)]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <div
            className={`md:hidden fixed inset-x-0 top-16 z-40 origin-top transition-[opacity,transform] duration-300 ease-out ${
              menuOpen
                ? "opacity-100 scale-y-100 pointer-events-auto"
                : "opacity-0 scale-y-95 pointer-events-none"
            }`}
            aria-hidden={!menuOpen}
          >
            <div className="mx-5 bg-[var(--2pt-white)] border border-[var(--2pt-black)]/10 rounded-2xl shadow-lg">
              <div className="p-5 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between py-3 border-b border-[var(--2pt-black)]/10 last:border-b-0 text-[13px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-black)]"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    openContactModal()
                  }}
                  className="mt-3 inline-flex items-center justify-between gap-2 px-4 h-12 rounded-full bg-[var(--2pt-black)] text-[var(--2pt-white)]"
                >
                  <span className="text-[11px] font-mono tracking-[0.22em] uppercase">
                    Let&rsquo;s talk
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  )
}
