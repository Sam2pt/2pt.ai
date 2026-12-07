import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { CASES } from "@/lib/cases"
import { WorkGrid } from "@/components/work/work-grid"
import { SITE_URL } from "@/lib/site"

const PAGE_URL = `${SITE_URL}/work`

export const metadata: Metadata = {
  title: "Case studies: creative, marketing and AI work for global brands",
  description:
    "Selected work from Two Point Technologies, the integrated innovation studio. Brands taken from brief to in-market across strategy, creative, media and performance, customer intelligence and technology.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Case studies: creative, marketing and AI work for global brands",
    description:
      "Brands taken from brief to in-market by Two Point Technologies.",
    images: ["/opengraph-image"],
  },
}

export default function WorkIndexPage() {
  const cases = CASES

  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1500px] min-[1920px]:max-w-[1760px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* Clean eyebrow */}
          <div className="mb-10 md:mb-14 flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60">
            <span className="w-2 h-2 bg-[var(--2pt-black)]/70" />
            <span>Work</span>
          </div>

          {/* Bold hero */}
          <header className="mb-20 md:mb-28 max-w-[1300px]">
            <h1
              className="font-semibold tracking-[-0.045em] leading-[0.95] text-[var(--2pt-black)] [text-wrap:balance]"
              style={{ fontSize: "clamp(56px, 11vw, 180px)" }}
            >
              <span className="block">Our clients stay.</span>
              <span className="block text-[var(--2pt-black)]/45">Here’s why.</span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] min-[1920px]:text-[22px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[700px]">
              Mars books us back every year. Yazoo has been with us for five
              years, Declaration for four. We work as one team with the brand:
              strategy, creative, media and the software underneath, and
              everything we build stays theirs.
            </p>
          </header>

          <WorkGrid cases={cases} />

          {/* CTA band */}
          <section className="mt-28 md:mt-36 border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
              <div className="md:col-span-8">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-5">
                  Start a project
                </p>
                <h2
                  className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
                  style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}
                >
                  <span className="block">Bring us the brief.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    We&rsquo;ll take it to market.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">
                  Send us a message
                </ContactCTA>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
              <Link href="/services" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                Services →
              </Link>
              <Link href="/studio" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                Studio →
              </Link>
              <Link href="/insights" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                Insights →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
