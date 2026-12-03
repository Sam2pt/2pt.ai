import { TypographicHero } from "@/components/sections/typographic-hero"
import { EditorialCases } from "@/components/sections/editorial-cases"
import { MethodSection } from "@/components/sections/method-section"
import { PullQuote } from "@/components/sections/pull-quote"
import { ServicesSection } from "@/components/sections/services-section"
import { ContactSection } from "@/components/sections/contact-section"
import { NoiseBackground } from "@/components/ui/noise-background"
import { FloatingNav } from "@/components/ui/floating-nav"

export default function Home() {
  return (
    <>
      <NoiseBackground />
      <FloatingNav />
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
