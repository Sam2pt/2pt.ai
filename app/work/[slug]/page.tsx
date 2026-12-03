import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FloatingNav } from "@/components/ui/floating-nav"
import { PosterTile } from "@/components/ui/poster-tile"
import { ContactCTA } from "@/components/ui/contact-cta"
import { CASES, getCase } from "@/lib/cases"

/**
 * /work/[slug] — individual case page.
 *
 * Storytelling order (modelled on the 2pttech.com pattern, but tightened
 * to 2pt voice):
 *   1. Full-bleed poster hero          (atmosphere + indexing)
 *   2. Masthead                        (client · sector · year · services)
 *   3. Title                           (the claim)
 *   4. Metric strip                    (3 outcomes)
 *   5. The brief                       (~55 words)
 *   6. What we did                     (~75 words)
 *   7. Deliverables                    (bullets)
 *   8. Optional pull quote
 *   9. Up-next pointer                 (the next case)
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
    title: `${c.client} — ${c.title} · 2pt case study`,
    description: c.lead,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${c.client} — ${c.title}`,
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

  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        {/* Hero poster */}
        <section className="relative">
          <PosterTile
            accent={c.accent}
            primitive={c.primitive}
            aspect="16/9"
            index={`Case · ${c.year}`}
            label={c.sector}
            imageSrc={c.imageSrc}
            imageAlt={c.client}
            imagePosition={c.imagePosition}
            className="w-full"
          />
        </section>

        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {/* Masthead */}
          <header className="pt-16 md:pt-24 pb-16 md:pb-20 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-12 md:mb-16">
              <dl className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <dt className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-2">
                    Client
                  </dt>
                  <dd className="text-[14px] md:text-[15px] font-medium text-[var(--2pt-black)]">
                    {c.client}
                    {c.brand ? (
                      <span className="block text-[var(--2pt-black)]/50 font-normal mt-0.5">
                        {c.brand}
                      </span>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-2">
                    Sector
                  </dt>
                  <dd className="text-[14px] md:text-[15px] font-medium text-[var(--2pt-black)]">
                    {c.sector}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-2">
                    Year
                  </dt>
                  <dd className="text-[14px] md:text-[15px] font-medium text-[var(--2pt-black)] tabular-nums">
                    {c.year}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-2">
                    Services
                  </dt>
                  <dd className="text-[14px] md:text-[15px] font-medium text-[var(--2pt-black)]">
                    {c.services.join(" · ")}
                  </dd>
                </div>
              </dl>
            </div>

            <h1 className="text-[44px] md:text-[80px] lg:text-[96px] font-medium tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)] [text-wrap:balance] max-w-[1100px]">
              {c.title}
            </h1>
          </header>

          {/* Metric strip */}
          <section
            aria-label="Headline outcomes"
            className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--2pt-black)]/10 divide-y md:divide-y-0 md:divide-x divide-[var(--2pt-black)]/10"
          >
            {c.metrics.map((m) => (
              <div key={m.label} className="py-10 md:py-14 md:px-10 first:md:pl-0 last:md:pr-0">
                <div className="text-[44px] md:text-[64px] font-medium tracking-[-0.03em] leading-none text-[var(--2pt-black)]">
                  {m.value}
                </div>
                <div className="mt-4 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/50">
                  {m.label}
                </div>
              </div>
            ))}
          </section>

          {/* Brief + Approach */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  The brief
                </p>
                <p className="text-[18px] md:text-[21px] leading-[1.5] text-[var(--2pt-black)]/85 [text-wrap:pretty]">
                  {c.challenge}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  What we did
                </p>
                <p className="text-[17px] md:text-[20px] leading-[1.55] text-[var(--2pt-black)]/80 [text-wrap:pretty]">
                  {c.approach}
                </p>
              </div>
            </div>
          </section>

          {/* Mid-page secondary image, full-bleed inside container */}
          {c.secondaryImageSrc ? (
            <section className="py-10 md:py-16 border-b border-[var(--2pt-black)]/10">
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <Image
                  src={c.secondaryImageSrc}
                  alt={`${c.client} — in context`}
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            </section>
          ) : null}

          {/* Optional pull quote */}
          {c.quote ? (
            <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
              <blockquote className="max-w-[920px]">
                <p className="text-[28px] md:text-[42px] font-medium tracking-[-0.025em] leading-[1.2] text-[var(--2pt-black)] [text-wrap:balance]">
                  <span className="text-[var(--2pt-green)]">&ldquo;</span>
                  {c.quote.body}
                  <span className="text-[var(--2pt-green)]">&rdquo;</span>
                </p>
                <footer className="mt-8 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50">
                  — {c.quote.attribution}
                </footer>
              </blockquote>
            </section>
          ) : null}

          {/* What we delivered */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-4">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  What we delivered
                </p>
                <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]">
                  Each piece built, deployed and handed to the client.
                </h2>
              </div>
              <ul className="md:col-span-8 divide-y divide-[var(--2pt-black)]/10 border-t border-[var(--2pt-black)]/10">
                {c.deliverables.map((d, i) => (
                  <li
                    key={d}
                    className="grid grid-cols-12 gap-4 md:gap-8 py-5 md:py-6 items-baseline"
                  >
                    <span className="col-span-1 text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/35 pt-1">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="col-span-11 text-[16px] md:text-[18px] text-[var(--2pt-black)]/85 leading-[1.5]">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Up next */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="flex items-center justify-between gap-6 mb-10">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
                Up next
              </p>
              <Link
                href="/work"
                className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                ← Back to all work
              </Link>
            </div>
            <Link
              href={`/work/${next.slug}`}
              className="group block"
              aria-label={`Open the ${next.client} case study`}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
                <div className="md:col-span-4">
                  <PosterTile
                    accent={next.accent}
                    primitive={next.primitive}
                    aspect="4/5"
                    imageSrc={next.imageSrc}
                    imageAlt={next.client}
                    imagePosition={next.imagePosition}
                  />
                </div>
                <div className="md:col-span-8">
                  <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-3">
                    {next.sector} · {next.year}
                  </p>
                  <h3 className="text-[32px] md:text-[52px] font-medium tracking-[-0.025em] leading-[1.05] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500 [text-wrap:balance]">
                    {next.client}. {next.title}
                  </h3>
                </div>
              </div>
            </Link>
          </section>

          {/* CTA */}
          <section className="py-20 md:py-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  A brief in mind?
                </p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)]">
                  <span className="block">Bring the problem.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    We&rsquo;ll bring the system.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-5 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Book a call</ContactCTA>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
