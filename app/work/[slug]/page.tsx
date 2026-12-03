import type { Metadata } from "next"
import { Fragment } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { CASES, getCase } from "@/lib/cases"
import { caseTone } from "@/lib/work-tones"
import { CaseVisual } from "@/components/work/case-visual"

/**
 * /work/[slug] — individual case page.
 *
 * Type leads; images are held small because the Box sources are
 * preview-quality and pixelate at banner scale.
 */

const SITE_URL = "https://2pt.ai"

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
    title: `${c.client}. ${c.title} · 2pt case study`,
    description: c.lead,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${c.client}. ${c.title}`,
      description: c.lead,
      images: ["/opengraph-image"],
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
                <p
                  className="inline-flex flex-wrap items-center gap-x-2 px-3 py-2 mb-7 text-[10px] font-mono tracking-[0.28em] uppercase"
                  style={{ backgroundColor: tone.bg, color: tone.ink }}
                >
                  <span>{c.client}</span>
                  {c.brand ? <span>· {c.brand}</span> : null}
                  <span>· {c.year}</span>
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

        {/* Metric band: the case's own two-tone pair, full bleed */}
        <section
          aria-label="Headline outcomes"
          className="mt-16 md:mt-24"
          style={{ backgroundColor: tone.bg, color: tone.ink }}
        >
          <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3">
            {c.metrics.map((m, i) => (
              <div
                key={m.label}
                className={`py-10 md:py-16 ${i > 0 ? "border-t md:border-t-0 md:border-l md:pl-10" : ""} ${i < c.metrics.length - 1 ? "md:pr-10" : ""}`}
                style={{ borderColor: `color-mix(in srgb, ${tone.ink} 30%, transparent)` }}
              >
                <div
                  className="font-medium tracking-[-0.035em] leading-[0.95] [text-wrap:balance]"
                  style={{ fontSize: "clamp(40px, 5vw, 76px)" }}
                >
                  {m.value}
                </div>
                <div className="mt-4 text-[11px] font-mono tracking-[0.2em] uppercase leading-[1.5] max-w-[260px]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Brief + Approach */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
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

        {/* Optional pull quote on the case's colour */}
        {c.quote ? (
          <section style={{ backgroundColor: tone.bg, color: tone.ink }}>
            <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-28">
              <blockquote className="max-w-[920px]">
                <p className="text-[26px] md:text-[40px] min-[1920px]:text-[46px] font-medium tracking-[-0.025em] leading-[1.22] [text-wrap:balance]">
                  &ldquo;{c.quote.body}&rdquo;
                </p>
                <footer className="mt-8 text-[11px] font-mono tracking-[0.25em] uppercase">
                  {c.quote.attribution}
                </footer>
              </blockquote>
            </div>
          </section>
        ) : null}

        <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Deliverables, with the secondary image held small alongside */}
          <section className={`py-20 md:py-28 ${c.quote ? "" : "border-t border-[var(--2pt-black)]/10"}`}>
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
                    <span
                      className="shrink-0 flex items-center justify-center w-8 h-8 text-[10px] font-mono tabular-nums"
                      style={{ backgroundColor: tone.bg, color: tone.ink }}
                    >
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

          {/* Up next, on the next case's colour */}
          <section className="pb-16 md:pb-20">
            <Link
              href={`/work/${next.slug}`}
              className="group grid grid-cols-[88px_1fr] md:grid-cols-[140px_1fr_auto] gap-5 md:gap-10 items-center p-4 md:p-6 transition-transform duration-500 hover:-translate-y-0.5"
              style={{ backgroundColor: nextTone.bg, color: nextTone.ink }}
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
                <p className="text-[10px] font-mono tracking-[0.25em] uppercase mb-3">
                  Up next · {next.client}
                </p>
                <h3 className="text-[22px] md:text-[40px] font-medium tracking-[-0.025em] leading-[1.1] [text-wrap:balance]">
                  {next.title}
                </h3>
              </div>
              <span aria-hidden className="hidden md:block text-[28px] pr-2 transition-transform duration-500 group-hover:translate-x-1">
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

