import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { CASES, getCase } from "@/lib/cases"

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

  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {/* Masthead: type leads, image stays small so source quality never shows */}
          <header className="pt-32 md:pt-40 pb-16 md:pb-24 border-b border-[var(--2pt-black)]/10">
            <Link
              href="/work"
              className="inline-block mb-12 md:mb-16 text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50 hover:text-[var(--2pt-black)] transition-colors duration-500"
            >
              ← All work
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-end">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-6">
                  {c.client}
                  {c.brand ? ` · ${c.brand}` : ""} · {c.year}
                </p>
                <h1 className="text-[40px] md:text-[60px] lg:text-[72px] font-medium tracking-[-0.035em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]">
                  {c.title}
                </h1>
                <p className="mt-8 text-[17px] md:text-[19px] leading-[1.5] text-[var(--2pt-black)]/65 max-w-[520px] [text-wrap:pretty]">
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
                      {c.services.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="md:col-span-5">
                <CaseImage
                  src={c.imageSrc}
                  alt={c.client}
                  position={c.imagePosition}
                  client={c.client}
                  aspect="4/5"
                  sizes="(max-width: 768px) 90vw, 440px"
                  priority
                />
              </div>
            </div>
          </header>

          {/* Metric strip */}
          <section
            aria-label="Headline outcomes"
            className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--2pt-black)]/10 divide-y md:divide-y-0 md:divide-x divide-[var(--2pt-black)]/10"
          >
            {c.metrics.map((m) => (
              <div key={m.label} className="py-10 md:py-14 md:px-10 first:md:pl-0 last:md:pr-0">
                <div
                  className="font-medium tracking-[-0.03em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]"
                  style={{ fontSize: "clamp(36px, 4.2vw, 56px)" }}
                >
                  {m.value}
                </div>
                <div className="mt-4 text-[11px] font-mono tracking-[0.2em] uppercase leading-[1.5] text-[var(--2pt-black)]/50">
                  {m.label}
                </div>
              </div>
            ))}
          </section>

          {/* Brief + Approach */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  The brief
                </p>
                <p className="text-[17px] md:text-[19px] leading-[1.6] text-[var(--2pt-black)]/80 [text-wrap:pretty]">
                  {c.challenge}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  What we did
                </p>
                <p className="text-[17px] md:text-[19px] leading-[1.6] text-[var(--2pt-black)]/80 [text-wrap:pretty]">
                  {c.approach}
                </p>
              </div>
            </div>
          </section>

          {/* Optional pull quote */}
          {c.quote ? (
            <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
              <blockquote className="max-w-[880px]">
                <p className="text-[26px] md:text-[38px] font-medium tracking-[-0.025em] leading-[1.25] text-[var(--2pt-black)] [text-wrap:balance]">
                  <span className="text-[var(--2pt-green)]">&ldquo;</span>
                  {c.quote.body}
                  <span className="text-[var(--2pt-green)]">&rdquo;</span>
                </p>
                <footer className="mt-8 text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/50">
                  {c.quote.attribution}
                </footer>
              </blockquote>
            </section>
          ) : null}

          {/* Deliverables, with the secondary image held small alongside */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-6">
                  What shipped
                </p>
                {c.secondaryImageSrc ? (
                  <div className="max-w-[400px]">
                    <CaseImage
                      src={c.secondaryImageSrc}
                      alt={`${c.client} work`}
                      client={c.client}
                      aspect="4/3"
                      sizes="(max-width: 768px) 90vw, 400px"
                    />
                  </div>
                ) : null}
              </div>
              <ul className="md:col-span-7 divide-y divide-[var(--2pt-black)]/10 border-y border-[var(--2pt-black)]/10">
                {c.deliverables.map((d, i) => (
                  <li key={d} className="flex gap-6 md:gap-8 py-5 md:py-6 items-baseline">
                    <span className="shrink-0 w-6 text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/35">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="text-[16px] md:text-[18px] text-[var(--2pt-black)]/85 leading-[1.5]">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Up next */}
          <section className="py-16 md:py-20 border-b border-[var(--2pt-black)]/10">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-8">
              Up next
            </p>
            <Link
              href={`/work/${next.slug}`}
              className="group grid grid-cols-[96px_1fr] md:grid-cols-[140px_1fr] gap-6 md:gap-10 items-center"
              aria-label={`Open the ${next.client} case study`}
            >
              <CaseImage
                src={next.imageSrc}
                alt={next.client}
                position={next.imagePosition}
                client={next.client}
                aspect="4/5"
                sizes="140px"
                compact
              />
              <div>
                <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-3">
                  {next.client} · {next.year}
                </p>
                <h3 className="text-[24px] md:text-[40px] font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500 [text-wrap:balance]">
                  {next.title}
                </h3>
              </div>
            </Link>
          </section>

          {/* CTA */}
          <section className="py-20 md:py-28">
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

function CaseImage({
  src,
  alt,
  position,
  client,
  aspect,
  sizes,
  priority,
  compact,
}: {
  src?: string
  alt: string
  position?: string
  client: string
  aspect: string
  sizes: string
  priority?: boolean
  compact?: boolean
}) {
  return (
    <div
      className="relative w-full overflow-hidden border border-[var(--2pt-black)]/10 bg-[var(--2pt-white)]"
      style={{ aspectRatio: aspect }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={90}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position ?? "center" }}
        />
      ) : (
        <div className="absolute inset-0 flex items-end p-4 md:p-6">
          <span
            className={`font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]/80 ${
              compact ? "text-[14px]" : "text-[32px]"
            }`}
          >
            {client}.
          </span>
        </div>
      )}
    </div>
  )
}
