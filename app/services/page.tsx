import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { Panel, PanelLabel } from "@/components/ui/panel"
import { SERVICES } from "@/lib/services"

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/services`

export const metadata: Metadata = {
  title: "Services. The disciplines a modern CMO runs.",
  description:
    "Strategy, creative, media, brand, customer intelligence and technology. The disciplines a modern CMO runs, rebuilt by Two Point Technologies for the AI era.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Services · Two Point Technologies",
    description:
      "Six disciplines. One studio. Each ships a production system the client owns.",
    images: ["/opengraph-image"],
  },
}

export default function ServicesHubPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* System header */}
          <div className="flex items-center justify-between mb-16 md:mb-20 border-b border-[var(--2pt-black)]/12 pb-4">
            <div className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              <span className="text-[var(--2pt-black)]/35">file</span>
              <span>/ services /</span>
              <span className="text-[var(--2pt-black)]/85">
                {SERVICES.length.toString().padStart(2, "0")} disciplines
              </span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
              List view
            </span>
          </div>

          {/* Bold hero */}
          <header className="mb-20 md:mb-28 max-w-[1300px]">
            <h1
              className="font-semibold tracking-[-0.045em] leading-[0.9] text-[var(--2pt-black)] [text-wrap:balance]"
              style={{ fontSize: "clamp(56px, 11vw, 180px)" }}
            >
              <span className="block">What we do,</span>
              <span className="block text-[var(--2pt-green)]">what we don&rsquo;t.</span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[700px]">
              Six disciplines, one studio. Pick one or pick all six. Every
              engagement ships a production system the client owns at the end.
              We do not deploy AI for legal, HR or anything outside the
              marketing remit.
            </p>
          </header>

          {/* Services panel — single frame, discipline rows inside */}
          <Panel
            titleBar={
              <>
                <PanelLabel>
                  <span className="text-[var(--2pt-black)]/35">panel/</span>
                  <span className="text-[var(--2pt-black)]/80">disciplines</span>
                </PanelLabel>
                <PanelLabel className="text-[var(--2pt-black)]/45">
                  {SERVICES.length.toString().padStart(2, "0")} / {SERVICES.length.toString().padStart(2, "0")}
                </PanelLabel>
              </>
            }
          >
            <ul className="divide-y divide-[var(--2pt-black)]/10">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group block px-5 md:px-8 py-8 md:py-12 hover:bg-[var(--2pt-offwhite)]/60 transition-colors duration-500"
                  >
                    <div className="grid grid-cols-12 gap-6 md:gap-10 items-start">
                      {/* Big index */}
                      <div className="col-span-2 md:col-span-1">
                        <span
                          className="font-mono tabular-nums tracking-[-0.02em] text-[var(--2pt-black)]/25 group-hover:text-[var(--2pt-green)] transition-colors duration-500 block"
                          style={{ fontSize: "clamp(28px, 3.4vw, 54px)", lineHeight: 0.9 }}
                        >
                          {s.index}
                        </span>
                      </div>

                      {/* Discipline name + lead */}
                      <div className="col-span-10 md:col-span-5">
                        <h3
                          className="font-semibold tracking-[-0.025em] leading-[0.95] text-[var(--2pt-black)]"
                          style={{ fontSize: "clamp(28px, 3.6vw, 60px)" }}
                        >
                          {s.name}
                        </h3>
                        <p className="mt-3 text-[15px] md:text-[17px] leading-[1.45] text-[var(--2pt-black)]/70 max-w-[480px]">
                          {s.lead}
                        </p>
                      </div>

                      {/* Capabilities — three-col mono list */}
                      <div className="col-span-12 md:col-span-5">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {s.capabilities.map((cap) => (
                            <li
                              key={cap.title}
                              className="flex gap-2.5 text-[13px] md:text-[14px] leading-[1.45] text-[var(--2pt-black)]/70"
                            >
                              <span className="font-mono text-[var(--2pt-black)]/30 shrink-0">—</span>
                              <span>{cap.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Arrow */}
                      <div className="col-span-12 md:col-span-1 flex md:justify-end md:self-end">
                        <span
                          aria-hidden
                          className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/35 group-hover:text-[var(--2pt-black)] transition-colors duration-500"
                        >
                          Open →
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>

          {/* CTA */}
          <section className="mt-28 md:mt-36 border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
              <div className="md:col-span-8">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-5">
                  Not sure where to start?
                </p>
                <h2
                  className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
                  style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}
                >
                  Bring the problem.
                  <br />
                  <span className="text-[var(--2pt-black)]/55">We&rsquo;ll pick the disciplines.</span>
                </h2>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">
                  Book a call
                </ContactCTA>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
