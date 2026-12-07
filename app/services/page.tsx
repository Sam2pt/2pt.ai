import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { SERVICES } from "@/lib/services"
import { serviceTone } from "@/lib/work-tones"
import { SITE_URL } from "@/lib/site"

const PAGE_URL = `${SITE_URL}/services`

export const metadata: Metadata = {
  title: "Marketing, creative, media and AI services",
  description:
    "Strategy, creative, media and performance, customer intelligence and technology. Five disciplines, one studio, taking brands from brief to in-market.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Services · Two Point Technologies",
    description:
      "Five disciplines. One studio. Everything we build is owned by the client.",
    images: ["/opengraph-image"],
  },
}

export default function ServicesHubPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1500px] min-[1920px]:max-w-[1760px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* Clean eyebrow */}
          <div className="mb-10 md:mb-14 flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60">
            <span className="w-2 h-2 bg-[var(--2pt-black)]/70" />
            <span>Services</span>
          </div>

          {/* Bold hero */}
          <header className="mb-20 md:mb-28 max-w-[1300px]">
            <h1
              className="font-semibold tracking-[-0.045em] leading-[0.95] text-[var(--2pt-black)] [text-wrap:balance]"
              style={{ fontSize: "clamp(44px, 7vw, 124px)" }}
            >
              <span className="block">Five disciplines.</span>
              <span className="block text-[var(--2pt-black)]/45">One studio, from brief to in&#8209;market.</span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] min-[1920px]:text-[22px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[720px]">
              Strategy, creative, media and performance, customer intelligence
              and technology. Pick one or run all five together. Everything we
              build is owned by the client at the end.
            </p>
          </header>

          <div className="border-t border-[var(--2pt-black)]/12">
            <ul className="divide-y divide-[var(--2pt-black)]/10">
              {SERVICES.map((s) => {
                const tone = serviceTone(s.slug)
                return (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group block py-8 md:py-12 hover:bg-[var(--2pt-white)]/70 transition-colors duration-500"
                  >
                    <div className="grid grid-cols-[auto_1fr] md:grid-cols-12 gap-x-5 gap-y-6 md:gap-10 items-start">
                      <div className="md:col-span-1">
                        <span className="flex items-center gap-2.5 pt-2 md:pt-3 font-mono tabular-nums text-[12px] tracking-[0.1em] text-[var(--2pt-black)]/45">
                          <span aria-hidden className="w-2.5 h-2.5" style={{ backgroundColor: tone.bg }} />
                          {s.index}
                        </span>
                      </div>

                      {/* Discipline name + lead */}
                      <div className="md:col-span-5">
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
                      <div className="col-span-2 md:col-span-5 md:pt-2">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {s.capabilities.map((cap) => (
                            <li
                              key={cap.title}
                              className="flex items-baseline gap-2.5 text-[13px] md:text-[14px] leading-[1.45] text-[var(--2pt-black)]/70"
                            >
                              <span aria-hidden className="w-2 h-px shrink-0 translate-y-[-4px] bg-[var(--2pt-black)]/35" />
                              <span>{cap.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Arrow */}
                      <div className="col-span-2 md:col-span-1 flex md:justify-end md:self-end">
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
                )
              })}
            </ul>
          </div>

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
                  <span className="block">Bring us the brief.</span>
                  <span className="block text-[var(--2pt-black)]/55">We&rsquo;ll pick the disciplines.</span>
                </h2>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">
                  Send us a message
                </ContactCTA>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
