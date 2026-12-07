import { TypographicHero } from "@/components/sections/typographic-hero"
import { EditorialCases } from "@/components/sections/editorial-cases"
import { MethodSection } from "@/components/sections/method-section"
import { PullQuote } from "@/components/sections/pull-quote"
import { ServicesSection } from "@/components/sections/services-section"
import { ContactSection } from "@/components/sections/contact-section"
import { NoiseBackground } from "@/components/ui/noise-background"
import { FloatingNav } from "@/components/ui/floating-nav"
import type { Metadata } from "next"
import { SITE_URL } from "@/lib/site"
import { chedderSchema, conduitSchema, howToSchema, lumenSchema } from "@/lib/home-schema"

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
}

export default function Home() {
  return (
    <>
      <NoiseBackground />
      <FloatingNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [howToSchema, chedderSchema, lumenSchema, conduitSchema],
          }),
        }}
      />
      <main className="min-h-screen [overflow-x:clip]">
        <TypographicHero />
        <EditorialCases />
        <ServicesSection />
        <PullQuote />
        <MethodSection />
        <ContactSection />
      </main>
    </>
  )
}
