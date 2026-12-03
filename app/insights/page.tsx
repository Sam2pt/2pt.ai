import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { InsightsSection } from "@/components/sections/insights-section"
import { ContactCTA } from "@/components/ui/contact-cta"

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/insights`

export const metadata: Metadata = {
  title: "Insights. Arguments we make out loud.",
  description:
    "Positions the Two Point Technologies team has taken on marketing in the AI era. The full nine live in the Playbook.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Insights · Two Point Technologies",
    description:
      "Arguments 2pt makes out loud about marketing in the AI era.",
    images: ["/opengraph-image"],
  },
}

export default function InsightsPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="pt-20 md:pt-28">
          <InsightsSection />
        </div>

        {/* Pointer to the Playbook */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-12 pb-32 md:pb-48">
          <div className="border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-5">
                  Full argument
                </p>
                <h2 className="text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-[var(--2pt-black)] [text-wrap:balance]">
                  Nine positions.
                  <br />
                  <span className="text-[var(--2pt-black)]/55">
                    Four operating templates.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-7 space-y-6 text-[16px] md:text-[18px] leading-[1.7] text-[var(--2pt-black)]/75 [text-wrap:pretty]">
                <p>
                  The twelve positions on this page are the short version. The full
                  Playbook lays out nine positions the studio has taken on
                  marketing in the AI era, each with the reason, the
                  evidence and what a team should do about it.
                </p>
                <p>
                  Alongside the arguments, four operating templates to use
                  the day you read them. Concept-vs-execution tests. A
                  traffic-quality checklist. A retail-media creative
                  checklist. A reported-vs-cash reporting template.
                </p>
                <div className="pt-4">
                  <Link
                    href="/playbook"
                    className="group inline-flex items-baseline gap-3 text-[13px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1"
                  >
                    Open the Playbook
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  Disagree?
                </p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)]">
                  <span className="block">Good.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    Let&rsquo;s argue it out.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-5 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Book a call</ContactCTA>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
