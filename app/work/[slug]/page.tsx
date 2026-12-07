import type { Metadata } from "next"
import { Fragment } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { CASES, displayYear, getCase } from "@/lib/cases"
import { caseTone } from "@/lib/work-tones"
import { CaseVisual } from "@/components/work/case-visual"
import { SiteScroll } from "@/components/work/site-scroll"
import { VideoReel } from "@/components/work/video-reel"
import { CaseSpotlight } from "@/components/work/case-spotlight"
import { CaseFlow } from "@/components/work/case-flow"
import { CasePress } from "@/components/work/case-press"
import { CaseGallery } from "@/components/work/case-gallery"
import { SITE_URL } from "@/lib/site"
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld"

/**
 * /work/[slug] — individual case page.
 *
 * Type leads; images are held small because the Box sources are
 * preview-quality and pixelate at banner scale.
 */


/** Lead plus the headline metric, trimmed to fit a search snippet. */
function caseDescription(c: NonNullable<ReturnType<typeof getCase>>) {
  const m = c.metrics[0]
  const s = m ? `${c.lead} ${m.value} ${m.label.charAt(0).toLowerCase()}${m.label.slice(1)}.` : c.lead
  return s.length > 158 ? c.lead : s
}

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const c = getCase(slug)
  if (!c) return { title: "Work · Two Point Technologies" }
  const url = `${SITE_URL}/work/${c.slug}`
  return {
    title: `${c.client} case study: ${c.title.replace(/\.$/, "")}`,
    description: caseDescription(c),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${c.client}. ${c.title}`,
      description: caseDescription(c),
      images: c.imageSrc ? [c.imageSrc] : ["/opengraph-image"],
    },
  }
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const c = getCase(slug)
  if (!c) notFound()

  const index = CASES.findIndex((x) => x.slug === c.slug)
  const next = CASES[(index + 1) % CASES.length]
  const tone = caseTone(c.slug)
  const nextTone = caseTone(next.slug)

  return (
    <>
      <FloatingNav />
      <JsonLd
        data={[
          {
            "@type": "CreativeWork",
            "@id": `${SITE_URL}/work/${c.slug}#case`,
            name: `${c.client}: ${c.title}`,
            headline: c.title,
            description: c.lead,
            url: `${SITE_URL}/work/${c.slug}`,
            image: c.imageSrc ? `${SITE_URL}${c.imageSrc}` : undefined,
            genre: "Case study",
            creator: { "@id": `${SITE_URL}#organization` },
            publisher: { "@id": `${SITE_URL}#organization` },
            about: { "@type": "Organization", name: c.brand ? `${c.client} (${c.brand})` : c.client },
            keywords: [...c.services, c.sector].join(", "),
          },
          breadcrumbs([["Home", "/"], ["Work", "/work"], [c.client, `/work/${c.slug}`]]),
        ]}
      />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Masthead: type leads, image stays small so source quality never shows */}
          <header className="pt-32 md:pt-40">
            <Link
              href="/work"
              className="inline-block mb-12 md:mb-16 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50 hover:text-[var(--2pt-black)] transition-colors duration-500"
            >
              ← All work
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-end">
              <div className="md:col-span-7">
                <p className="flex flex-wrap items-center gap-x-2 mb-7 text-[10px] font-mono tracking-[0.28em] uppercase text-[var(--2pt-black)]/55">
                  <span aria-hidden className="w-2 h-2 mr-1" style={{ backgroundColor: tone.bg }} />
                  <span className="text-[var(--2pt-black)]/80">{c.client}</span>
                  {c.brand ? <span>· {c.brand}</span> : null}
                  {displayYear(c.year) ? <span>· {displayYear(c.year)}</span> : null}
                </p>
                <h1 className="text-[40px] md:text-[56px] lg:text-[72px] min-[1920px]:text-[88px] font-medium tracking-[-0.035em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]">
                  {c.title}
                </h1>
                <p className="mt-8 text-[17px] md:text-[19px] min-[1920px]:text-[21px] leading-[1.5] text-[var(--2pt-black)]/65 max-w-[560px] [text-wrap:pretty]">
                  {c.lead}
                </p>
                <dl className="mt-10 grid grid-cols-2 gap-6 max-w-[520px]">
                  <div>
                    <dt className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-2">
                      Sector
                    </dt>
                    <dd className="text-[14px] font-medium text-[var(--2pt-black)]/85">
                      {c.sector}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-2">
                      Services
                    </dt>
                    <dd className="text-[14px] font-medium text-[var(--2pt-black)]/85">
                      {c.services.map((svc, i) => (
                        <Fragment key={svc}>
                          <span className="whitespace-nowrap">
                            {svc}
                            {i < c.services.length - 1 ? "\u00a0·" : ""}
                          </span>
                          {i < c.services.length - 1 ? " " : null}
                        </Fragment>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="md:col-span-5">
                <CaseVisual
                  src={c.imageSrc}
                  alt={c.client}
                  slug={c.slug}
                  variant="masthead"
                  position={c.imagePosition}
                  sizes="(max-width: 768px) 90vw, 560px"
                  priority
                />
              </div>
            </div>
          </header>
        </div>

        {/* Headline outcomes: neutral, with a thin rule in the case's colour */}
        <section aria-label="Headline outcomes" className="mt-16 md:mt-24 max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="h-[3px] w-full" style={{ backgroundColor: tone.bg }} />
          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--2pt-black)]/10">
            {c.metrics.map((m, i) => (
              <div
                key={m.label}
                className={`py-10 md:py-14 ${i > 0 ? "border-t md:border-t-0 md:border-l border-[var(--2pt-black)]/10 md:pl-10" : ""} ${i < c.metrics.length - 1 ? "md:pr-10" : ""}`}
              >
                <div
                  className="font-medium tracking-[-0.035em] leading-[0.95] text-[var(--2pt-black)] [text-wrap:balance]"
                  style={{ fontSize: "clamp(36px, 4.4vw, 64px)" }}
                >
                  {m.value}
                </div>
                <div className="mt-4 text-[11px] font-mono tracking-[0.2em] uppercase leading-[1.5] max-w-[260px] text-[var(--2pt-black)]/50">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {c.spotlight ? <CaseSpotlight spotlight={c.spotlight} tone={tone} /> : null}

        <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Brief + Approach */}
          <section className="py-20 md:py-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  The brief
                </p>
                <p className="text-[17px] md:text-[19px] min-[1920px]:text-[20px] leading-[1.6] text-[var(--2pt-black)]/80 [text-wrap:pretty]">
                  {c.challenge}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  What we did
                </p>
                <p className="text-[17px] md:text-[19px] min-[1920px]:text-[20px] leading-[1.6] text-[var(--2pt-black)]/80 [text-wrap:pretty]">
                  {c.approach}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* The insight: one idea, set large */}
        {c.insight ? (
          <section aria-label="The insight" className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-28">
            <div className="border-t border-[var(--2pt-black)]/10 pt-12 md:pt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16">
              <p className="md:col-span-3 flex items-center gap-2 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 h-fit">
                <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
                The insight
              </p>
              <p className="md:col-span-9 text-[28px] md:text-[44px] min-[1920px]:text-[52px] font-medium tracking-[-0.03em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]">
                {c.insight}
              </p>
            </div>
          </section>
        ) : null}

        {c.flow ? <CaseFlow flow={c.flow} tone={tone} /> : null}

        {c.galleries?.map((g) => <CaseGallery key={g.eyebrow} gallery={g} tone={tone} />)}

        {/* How it ran: the engagement, step by step */}
        {c.timeline?.length ? (
          <section aria-label="How it ran" className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-28">
            <p className="flex items-center gap-2 mb-8 md:mb-10 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
              <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
              How it ran
            </p>
            <ol
              className={`grid grid-cols-1 gap-px bg-[var(--2pt-black)]/10 border border-[var(--2pt-black)]/10 ${
                c.timeline.length >= 5 ? "md:grid-cols-5" : c.timeline.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"
              }`}
            >
              {c.timeline.map((step, i) => (
                <li key={step.when} className="bg-[var(--2pt-offwhite)] p-5 md:p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tabular-nums tracking-[0.2em] text-[var(--2pt-black)]/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="h-px flex-1 mx-3 bg-[var(--2pt-black)]/10" />
                    <span aria-hidden className="w-1.5 h-1.5" style={{ backgroundColor: i === c.timeline!.length - 1 ? tone.bg : "rgba(10,10,12,0.2)" }} />
                  </div>
                  <p className="text-[13px] font-mono tracking-[0.12em] uppercase text-[var(--2pt-black)]/70">{step.when}</p>
                  <p className="text-[15px] md:text-[16px] leading-[1.5] text-[var(--2pt-black)]/80 [text-wrap:pretty]">{step.what}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Optional recorded pass through the client's live site */}
        {c.siteScroll || c.reel ? (
          <div className="mb-20 md:mb-28">
            {c.siteScroll ? <SiteScroll site={c.siteScroll} tone={tone} client={c.client} /> : null}
            {c.reel ? <VideoReel reel={c.reel} tone={tone} client={c.client} /> : null}
          </div>
        ) : null}

        {c.press ? <CasePress press={c.press} tone={tone} /> : null}

        {/* What happened: results narrative and extra proof points */}
        {c.results ? (
          <section aria-label="What happened" className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 pb-20 md:pb-28">
            <div className="border-t border-[var(--2pt-black)]/10 pt-12 md:pt-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-5">
                <p className="flex items-center gap-2 mb-6 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
                  <span aria-hidden className="w-2 h-2" style={{ backgroundColor: tone.bg }} />
                  What happened
                </p>
                <h2 className="text-[32px] md:text-[44px] font-medium tracking-[-0.03em] leading-[1.05] text-[var(--2pt-black)] [text-wrap:balance]">
                  {c.results.title}
                </h2>
              </div>
              <div className="md:col-span-7">
                <p className="text-[17px] md:text-[19px] min-[1920px]:text-[20px] leading-[1.6] text-[var(--2pt-black)]/80 [text-wrap:pretty]">
                  {c.results.body}
                </p>
                {c.results.points?.length ? (
                  <dl className="mt-10 grid grid-cols-2 gap-px bg-[var(--2pt-black)]/10 border border-[var(--2pt-black)]/10">
                    {c.results.points.map((pt) => (
                      <div key={pt.label} className="bg-[var(--2pt-offwhite)] p-5 md:p-6">
                        <dt className="sr-only">{pt.label}</dt>
                        <dd className="text-[28px] md:text-[36px] font-medium tracking-[-0.03em] leading-none tabular-nums text-[var(--2pt-black)]">
                          {pt.value}
                        </dd>
                        <p aria-hidden className="mt-3 text-[10px] md:text-[11px] font-mono tracking-[0.18em] uppercase leading-[1.5] text-[var(--2pt-black)]/50">
                          {pt.label}
                        </p>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        {/* Optional pull quote: neutral, marked by a rule in the case's colour */}
        {c.quote ? (
          <section className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="py-16 md:py-24 border-t border-[var(--2pt-black)]/10">
              <blockquote className="max-w-[920px] border-l-[3px] pl-6 md:pl-10" style={{ borderColor: tone.bg }}>
                <p className="text-[24px] md:text-[36px] min-[1920px]:text-[42px] font-medium tracking-[-0.025em] leading-[1.25] text-[var(--2pt-black)] [text-wrap:balance]">
                  &ldquo;{c.quote.body}&rdquo;
                </p>
                <footer className="mt-8 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50">
                  {c.quote.attribution}
                </footer>
              </blockquote>
            </div>
          </section>
        ) : null}

        <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Deliverables, with the secondary image held small alongside */}
          <section className="py-20 md:py-28 border-t border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  What shipped
                </p>
                {c.secondaryImageSrc ? (
                  <div className="max-w-[400px]">
                    <CaseVisual
                      src={c.secondaryImageSrc}
                      alt={`${c.client} work`}
                      slug={c.slug}
                      variant="secondary"
                      sizes="(max-width: 768px) 90vw, 400px"
                    />
                  </div>
                ) : null}
              </div>
              <ul className="md:col-span-7 divide-y divide-[var(--2pt-black)]/10 border-y border-[var(--2pt-black)]/10">
                {c.deliverables.map((d, i) => (
                  <li key={d} className="flex gap-5 md:gap-7 py-5 md:py-6 items-center">
                    <span className="shrink-0 w-6 text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/40">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="text-[16px] md:text-[18px] text-[var(--2pt-black)]/85 leading-[1.45]">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Up next */}
          <section className="pb-16 md:pb-20">
            <Link
              href={`/work/${next.slug}`}
              className="group grid grid-cols-[88px_1fr] md:grid-cols-[140px_1fr_auto] gap-5 md:gap-10 items-center p-4 md:p-6 bg-[var(--2pt-white)] border border-[var(--2pt-black)]/10 hover:border-[var(--2pt-black)]/25 transition-colors duration-500"
              aria-label={`Open the ${next.client} case study`}
            >
              <CaseVisual
                src={next.imageSrc}
                alt={next.client}
                slug={next.slug}
                variant="thumb"
                position={next.imagePosition}
                sizes="140px"
              />
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[10px] font-mono tracking-[0.25em] uppercase mb-3 text-[var(--2pt-black)]/50">
                  <span aria-hidden className="w-2 h-2" style={{ backgroundColor: nextTone.bg }} />
                  Up next · {next.client}
                </p>
                <h3 className="text-[22px] md:text-[36px] font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]">
                  {next.title}
                </h3>
              </div>
              <span aria-hidden className="hidden md:block text-[24px] pr-2 text-[var(--2pt-black)]/40 group-hover:text-[var(--2pt-black)] transition-[color,transform] duration-500 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </section>

          {/* CTA */}
          <section className="py-20 md:py-28 border-t border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end">
              <div className="md:col-span-8">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  Start a project
                </p>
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

