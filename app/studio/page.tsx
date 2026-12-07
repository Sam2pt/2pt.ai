import type { Metadata } from "next"
import { FloatingNav } from "@/components/ui/floating-nav"
import { StudioExperience } from "@/components/studio/studio-experience"
import { SITE_URL } from "@/lib/site"

const PAGE_URL = `${SITE_URL}/studio`

export const metadata: Metadata = {
  title: "About the studio: creative, marketing and technology in New York and London",
  description:
    "Two Point Technologies is a studio of marketers, creatives and engineers. New York and London since 2017. Member of the Anthropic Claude Partner Network.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Studio · Two Point Technologies",
    description: "Marketing should be an asset, not an expense. A studio of marketers, creatives and engineers in New York and London.",
    images: ["/opengraph-image"],
  },
}

export default function StudioPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen [overflow-x:clip]">
        <StudioExperience />
      </main>
    </>
  )
}
