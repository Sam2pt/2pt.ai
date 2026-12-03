import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { PosterTile } from "@/components/ui/poster-tile"
import { ContactCTA } from "@/components/ui/contact-cta"
import { SERVICES } from "@/lib/services"

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/services`

export const metadata: Metadata = {
  title: "Services. The six disciplines, run by AI engineers.",
  description:
    "Strategy, creative, media, brand, customer intelligence and technology. The six disciplines a modern CMO already runs, rebuilt by Two Point Technologies with AI engineering alongside.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Services · Two Point Technologies",
    description:
      "Six disciplines. One operating model. Each discipline ships production AI the client owns.",
    images: ["/opengraph-image"],
  },
}

export default function ServicesHubPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-32 md:pt-44 pb-32 md:pb-48">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
              <span className="text-[var(--2pt-black)]/30 mr-2">Services</span>
              Six disciplines · One operating model
            </span>
          </div>

          <header className="max-w-[1100px] mb-20 md:mb-28">
            <h1 className="text-[52px] md:text-[96px] font-medium tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)] [text-wrap:balance]">
              <span className="block">The disciplines</span>
              <span className="block text-[var(--2pt-black)]/55">
                a modern CMO runs,
              </span>
              <span className="block">
                run by <span className="text-[var(--2pt-green)]">AI engineers.</span>
              </span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] leading-[1.55] text-[var(--2pt-black)]/70 max-w-[720px] [text-wrap:pretty]">
              Strategy, creative, media, brand, customer intelligence,
              technology. Pick one. Pick all six. Every engagement ships a
              production system the client owns at the end.
            </p>
          </header>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group block"
              >
                <PosterTile
                  accent={s.accent}
                  primitive={
                    s.accent === "green"
                      ? "mesh"
                      : s.accent === "cyan"
                        ? "arc"
                        : s.accent === "violet"
                          ? "contour"
                          : s.accent === "amber"
                            ? "wedge"
                            : s.accent === "rose"
                              ? "orb"
                              : "spire"
                  }
                  aspect="4/5"
                  index={s.index}
                  label={s.tagline}
                  className="transition-transform duration-[900ms] group-hover:scale-[1.01]"
                />
                <div className="mt-6">
                  <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-2">
                    {s.index} · Service
                  </p>
                  <h3 className="text-[24px] md:text-[28px] font-medium tracking-[-0.025em] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-[14px] md:text-[15px] leading-[1.55] text-[var(--2pt-black)]/65 [text-wrap:pretty]">
                    {s.lead}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <section className="mt-28 md:mt-40 border-t border-[var(--2pt-black)]/10 pt-16 md:pt-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  Not sure where to start?
                </p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)]">
                  <span className="block">Bring the problem.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    We&rsquo;ll pick the disciplines.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-5 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Book a call</ContactCTA>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
