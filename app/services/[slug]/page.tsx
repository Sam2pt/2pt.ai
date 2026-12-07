import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { SERVICES, getService } from "@/lib/services"
import { displayYear, getCase, type CaseStudy } from "@/lib/cases"
import { serviceTone } from "@/lib/work-tones"
import { CaseVisual } from "@/components/work/case-visual"
import { SITE_URL } from "@/lib/site"
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld"


// The phrase buyers search for each discipline, used in the page title.
const SEARCH_NAME: Record<string, string> = {
  strategy: "Marketing strategy agency",
  creative: "Creative agency",
  media: "Media and performance marketing agency",
  "customer-intelligence": "Customer intelligence and analytics agency",
  technology: "Technology and AI agency",
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return { title: "Services · 2pt" }
  const url = `${SITE_URL}/services/${s.slug}`
  return {
    title: `${SEARCH_NAME[s.slug] ?? `${s.name} agency`} in New York and London`,
    description: s.lead,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${s.name} · Two Point Technologies`,
      description: s.lead,
      images: ["/opengraph-image"],
    },
  }
}

const STAGES = [
  { name: "Discover", when: "Weeks 1-2", line: "We audit the function, the stack and the market." },
  { name: "Define", when: "Weeks 2-4", line: "The brief, the measurement model and the build plan." },
  { name: "Design", when: "Weeks 4-10", line: "Built by a mixed pod inside your stack." },
  { name: "Deploy", when: "Week 10 on", line: "Shipped live, run with you, then handed over." },
]

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()

  const others = SERVICES.filter((x) => x.slug !== s.slug)
  const cases = s.cases
    .map((c) => getCase(c))
    .filter((c): c is CaseStudy => Boolean(c))
    .slice(0, 3)

  const tone = serviceTone(s.slug)
  const eyebrow =
    "text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45"

  return (
    <>
      <FloatingNav />
      <JsonLd
        data={[
          {
            "@type": "Service",
            "@id": `${SITE_URL}/services/${s.slug}#service`,
            name: s.name,
            serviceType: s.name,
            description: s.lead,
            url: `${SITE_URL}/services/${s.slug}`,
            provider: { "@id": `${SITE_URL}#organization` },
            areaServed: [
              { "@type": "City", name: "New York" },
              { "@type": "City", name: "London" },
              { "@type": "Country", name: "United States" },
              { "@type": "Country", name: "United Kingdom" },
            ],
          },
          breadcrumbs([["Home", "/"], ["Services", "/services"], [s.name, `/services/${s.slug}`]]),
        ]}
      />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <header className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="pt-32 md:pt-40 pb-16 md:pb-24">
            <Link
              href="/services"
              className="inline-block mb-12 md:mb-16 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50 hover:text-[var(--2pt-black)] transition-colors duration-500"
            >
              ← All services
            </Link>
            <p className="flex items-center gap-2.5 mb-6 text-[10px] font-mono tracking-[0.3em] uppercase tabular-nums text-[var(--2pt-black)]/50">
              <span aria-hidden className="w-2.5 h-2.5" style={{ backgroundColor: tone.bg }} />
              {s.index} / {SERVICES.length.toString().padStart(2, "0")} · Discipline
            </p>
            <h1 className="text-[48px] md:text-[80px] lg:text-[96px] min-[1920px]:text-[120px] font-medium tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)]">
              {s.name}.
            </h1>
            <p className="mt-6 text-[22px] md:text-[32px] min-[1920px]:text-[38px] font-medium tracking-[-0.02em] leading-[1.2] max-w-[820px] text-[var(--2pt-black)]/55 [text-wrap:balance]">
              {s.tagline}
            </p>
          </div>
          <div className="h-[3px] w-full" style={{ backgroundColor: tone.bg }} />
        </header>

        <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">

          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
              <p className={`md:col-span-4 ${eyebrow}`}>What it is</p>
              <div className="md:col-span-8">
                <p className="text-[20px] md:text-[24px] min-[1920px]:text-[26px] leading-[1.45] text-[var(--2pt-black)]/85 [text-wrap:pretty]">
                  {s.lead}
                </p>
                <p className="mt-8 text-[16px] md:text-[18px] min-[1920px]:text-[19px] leading-[1.65] text-[var(--2pt-black)]/65 max-w-[720px] [text-wrap:pretty]">
                  {s.intro}
                </p>
              </div>
            </div>
          </section>

          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
              <p className={`md:col-span-4 ${eyebrow}`}>What it covers</p>
              <ul className="md:col-span-8 divide-y divide-[var(--2pt-black)]/10 border-t border-[var(--2pt-black)]/10">
                {s.capabilities.map((cap, i) => (
                  <li key={cap.title} className="flex gap-6 md:gap-8 py-6 md:py-7">
                    <span className="shrink-0 w-6 pt-1.5 text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/35">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[18px] md:text-[20px] font-medium tracking-[-0.015em] text-[var(--2pt-black)]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-[15px] md:text-[16px] leading-[1.6] text-[var(--2pt-black)]/65">
                        {cap.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
              <div className="md:col-span-4">
                <p className={`${eyebrow} mb-5`}>How it runs</p>
                <p className="text-[15px] md:text-[16px] leading-[1.6] text-[var(--2pt-black)]/60 max-w-[300px]">
                  {s.name} runs through the same four stages as every engagement.
                </p>
              </div>
              <ol className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-x-10 border-t border-[var(--2pt-black)]/10">
                {STAGES.map((st, i) => (
                  <li key={st.name} className="py-6 md:py-7 border-b border-[var(--2pt-black)]/10 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0 md:[&:nth-last-child(2)]:border-b lg:[&:nth-last-child(2)]:border-b-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[18px] md:text-[20px] font-medium tracking-[-0.015em] text-[var(--2pt-black)]">
                        <span className="inline-block w-7 mr-2 align-baseline text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/40">
                          {(i + 1).toString().padStart(2, "0")}
                        </span>
                        {st.name}
                      </span>
                      <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/40 whitespace-nowrap">
                        {st.when}
                      </span>
                    </div>
                    <p className="mt-2 text-[15px] leading-[1.55] text-[var(--2pt-black)]/65">
                      {st.line}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {cases.length > 0 ? (
            <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
                <div className="md:col-span-4">
                  <p className={`${eyebrow} mb-5`}>In the work</p>
                  <Link
                    href="/work"
                    className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/55 hover:text-[var(--2pt-black)] border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-0.5 transition-colors duration-500"
                  >
                    All work →
                  </Link>
                </div>
                <ul className="md:col-span-8 divide-y divide-[var(--2pt-black)]/10 border-t border-[var(--2pt-black)]/10">
                  {cases.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/work/${c.slug}`}
                        className="group grid grid-cols-[64px_1fr_auto] md:grid-cols-[80px_1fr_auto] gap-5 md:gap-8 items-center py-5"
                      >
                        <CaseVisual
                          src={c.imageSrc}
                          alt={c.client}
                          slug={c.slug}
                          variant="thumb"
                          position={c.imagePosition}
                          sizes="80px"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-1.5">
                            {c.client}{displayYear(c.year) ? ` · ${displayYear(c.year)}` : ""}
                          </p>
                          <p className="text-[17px] md:text-[20px] font-medium tracking-[-0.015em] leading-[1.25] text-[var(--2pt-black)] group-hover:underline underline-offset-4 decoration-1 [text-wrap:balance]">
                            {c.title}
                          </p>
                        </div>
                        <span
                          aria-hidden
                          className="text-[var(--2pt-black)]/35 group-hover:text-[var(--2pt-black)] group-hover:translate-x-1 transition-all duration-500"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
              <p className={`md:col-span-4 ${eyebrow}`}>Other disciplines</p>
              <ul className="md:col-span-8 divide-y divide-[var(--2pt-black)]/10 border-t border-[var(--2pt-black)]/10">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/services/${o.slug}`}
                      className="group flex items-baseline justify-between gap-6 py-4 md:py-5"
                    >
                      <span className="flex items-center gap-4 text-[18px] md:text-[22px] font-medium tracking-[-0.02em] text-[var(--2pt-black)]">
                        <span aria-hidden className="w-2.5 h-2.5 shrink-0" style={{ backgroundColor: serviceTone(o.slug).bg }} />
                        <span className="group-hover:underline underline-offset-4 decoration-1">{o.name}</span>
                      </span>
                      <span className="hidden sm:block text-[14px] text-[var(--2pt-black)]/50 text-right">
                        {o.tagline}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="py-20 md:py-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end">
              <div className="md:col-span-8">
                <p className={`${eyebrow} mb-4`}>Start a project</p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.05] text-[var(--2pt-black)]">
                  <span className="block">Bring us the brief.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    We&rsquo;ll take it to market.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Send us a message</ContactCTA>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
