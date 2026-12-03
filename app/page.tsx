import { TypographicHero } from "@/components/sections/typographic-hero"
import { EditorialCases } from "@/components/sections/editorial-cases"
import { ImpactStrip } from "@/components/sections/impact-strip"
import { MethodSection } from "@/components/sections/method-section"
import { PullQuote } from "@/components/sections/pull-quote"
import { ServicesSection } from "@/components/sections/services-section"
import { ContactSection } from "@/components/sections/contact-section"
import { DeployConsole } from "@/components/mobile/deploy-console"
import { NoiseBackground } from "@/components/ui/noise-background"
import { FloatingNav } from "@/components/ui/floating-nav"

export default function Home() {
  return (
    <>
      <NoiseBackground />
      <FloatingNav />
      <main className="min-h-screen [overflow-x:clip]">
        <div className="hidden md:contents">
          <TypographicHero />
          <EditorialCases />
          <ImpactStrip />
          <ServicesSection />
          <PullQuote />
          <MethodSection />
          <ContactSection />
        </div>
        <div className="md:hidden">
          <DeployConsole />
        </div>
      </main>
    </>
  )
}
