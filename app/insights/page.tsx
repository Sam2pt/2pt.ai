import type { Metadata } from "next"
import { FloatingNav } from "@/components/ui/floating-nav"
import { InsightsSection } from "@/components/sections/insights-section"
import { ContactCTA } from "@/components/ui/contact-cta"
import { PlaybookFeature } from "@/components/insights/playbook-feature"

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/insights`

export const metadata: Metadata = {
  title: "Insights. Points of view from the studio.",
  description:
    "Positions the Two Point Technologies team has taken on marketing in the AI era. The full nine live in the Playbook.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Insights · Two Point Technologies",
    description:
      "Points of view from 2pt on marketing in the intelligent age.",
    images: ["/opengraph-image"],
  },
}

export default function InsightsPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="pt-20 md:pt-28">
          <InsightsSection feature={<PlaybookFeature />} />
        </div>

        {/* Closing prompt */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-12 pb-32 md:pb-48">
          <div className="border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  Want to go deeper?
                </p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)]">
                  <span className="block">Every brand is different.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    Let&rsquo;s talk it through.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-5 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Send us a message</ContactCTA>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
