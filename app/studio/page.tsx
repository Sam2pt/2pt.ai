import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { StudioSection } from "@/components/sections/studio-section"
import { ContactCTA } from "@/components/ui/contact-cta"

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/studio`

export const metadata: Metadata = {
  title: "Studio. Agency craft meets AI engineering.",
  description:
    "Two Point Technologies is a studio of marketers, creatives and engineers working inside enterprise marketing departments. New York and London. Member of the Anthropic Claude Partner Network.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Studio · Two Point Technologies",
    description:
      "A studio where agency craft meets AI engineering. New York and London.",
    images: ["/opengraph-image"],
  },
}

export default function StudioPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="pt-20 md:pt-28">
          <StudioSection />
        </div>

        {/* Supporting band — quiet manifesto */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-12 pb-32 md:pb-48">
          <div className="border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-5">
                  How we got here
                </p>
                <h2 className="text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-[var(--2pt-black)] [text-wrap:balance]">
                  Twenty years of agency.
                  <br />
                  <span className="text-[var(--2pt-black)]/55">
                    Five years of AI engineering.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-7 space-y-6 text-[16px] md:text-[18px] leading-[1.7] text-[var(--2pt-black)]/75 [text-wrap:pretty]">
                <p>
                  The founders came out of integrated agencies, retail media
                  networks and in-house marketing functions. They built and
                  ran creative departments, media practices, brand programmes
                  for Mars, Yamaha, Walmart and dozens of DTC brands.
                </p>
                <p>
                  The studio became 2pt when it became clear the next
                  generation of marketing work would need production
                  engineering alongside the craft. Not a tooling layer bolted
                  on. The engineers in the room from day one.
                </p>
                <p>
                  Now the studio runs as a single team of marketers,
                  creatives and engineers. The brief lands. The pod gets
                  built. The system ships. The client owns it.
                </p>
              </div>
            </div>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  Talk to the studio
                </p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)]">
                  <span className="block">A brief, a problem,</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    a coffee in NYC or LDN.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-5 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Book a call</ContactCTA>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
              <Link href="/work" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                → Work
              </Link>
              <Link href="/services" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                → Services
              </Link>
              <Link href="/playbook" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                → Playbook
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
