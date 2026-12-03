import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FloatingNav } from "@/components/ui/floating-nav"
import { PosterTile } from "@/components/ui/poster-tile"
import { ContactCTA } from "@/components/ui/contact-cta"
import { SERVICES, getService } from "@/lib/services"
import { getCase } from "@/lib/cases"

const SITE_URL = "https://2pt.ai"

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
    title: `${s.name}. ${s.tagline} · 2pt`,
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

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()

  const index = SERVICES.findIndex((x) => x.slug === s.slug)
  const next = SERVICES[(index + 1) % SERVICES.length]
  const cases = s.cases.map((c) => getCase(c)).filter(Boolean)

  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        {/* Hero band */}
        <section className="relative">
          <PosterTile
            accent={s.accent}
            primitive={
              s.accent === "green"
                ? "mesh"
                : s.accent === "cyan"
                  ? "arc"
                  : s.accent === "violet"
                    ? "contour"
                    : s.accent === "amber"
                      ? "wedge"
                      : s.accent === "rose"
                        ? "orb"
                        : "spire"
            }
            aspect="16/9"
            index={`Service · ${s.index}`}
            label={s.tagline}
            className="w-full"
          />
        </section>

        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {/* Title band */}
          <header className="pt-16 md:pt-24 pb-16 md:pb-20 border-b border-[var(--2pt-black)]/10">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-6">
              {s.index} · Service
            </p>
            <h1 className="text-[52px] md:text-[96px] font-medium tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)] [text-wrap:balance]">
              <span className="block">{s.name}.</span>
              <span className="block text-[var(--2pt-black)]/55">
                {s.tagline}
              </span>
            </h1>
          </header>

          {/* Lead */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <p className="md:col-span-5 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
                What this is
              </p>
              <p className="md:col-span-7 text-[20px] md:text-[26px] leading-[1.45] text-[var(--2pt-black)]/85 [text-wrap:pretty]">
                {s.intro}
              </p>
            </div>
          </section>

          {/* Capabilities */}
          <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12 md:mb-16">
              <div className="md:col-span-4">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-5">
                  Capabilities
                </p>
                <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]">
                  The work the team actually does.
                </h2>
              </div>
            </div>
            <ul className="divide-y divide-[var(--2pt-black)]/10 border-t border-[var(--2pt-black)]/10">
              {s.capabilities.map((cap, i) => (
                <li
                  key={cap.title}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-8 md:py-10"
                >
                  <div className="md:col-span-1 text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/35 pt-2">
                    {(i + 1).toString().padStart(2, "0")}
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="text-[19px] md:text-[22px] font-medium tracking-[-0.02em] text-[var(--2pt-black)]">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="md:col-span-6 text-[15px] md:text-[17px] leading-[1.55] text-[var(--2pt-black)]/70">
                    {cap.body}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Selected work for this service */}
          {cases.length > 0 ? (
            <section className="py-20 md:py-28 border-b border-[var(--2pt-black)]/10">
              <div className="flex items-end justify-between gap-6 mb-12 md:mb-16">
                <div>
                  <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-5">
                    Selected work
                  </p>
                  <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)]">
                    {s.name} in production.
                  </h2>
                </div>
                <Link
                  href="/work"
                  className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] transition-colors duration-500"
                >
                  All work →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
                {cases.map((c) =>
                  c ? (
                    <Link
                      key={c.slug}
                      href={`/work/${c.slug}`}
                      className="group block"
                    >
                      <PosterTile
                        accent={c.accent}
                        primitive={c.primitive}
                        aspect="5/4"
                        imageSrc={c.imageSrc}
                        imageAlt={c.client}
                        className="transition-transform duration-[900ms] group-hover:scale-[1.01]"
                      />
                      <div className="mt-5">
                        <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-2">
                          {c.sector}
                        </p>
                        <h3 className="text-[20px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500 [text-wrap:balance]">
                          {c.client}. {c.title}
                        </h3>
                      </div>
                    </Link>
                  ) : null,
                )}
              </div>
            </section>
          ) : null}

          {/* Up next */}
          <section className="py-16 md:py-20 border-b border-[var(--2pt-black)]/10">
            <div className="flex items-center justify-between gap-6">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
                Next discipline
              </p>
              <Link
                href="/services"
                className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                ← Back to services
              </Link>
            </div>
            <Link
              href={`/services/${next.slug}`}
              className="group block mt-8"
            >
              <h3 className="text-[32px] md:text-[52px] font-medium tracking-[-0.025em] leading-[1.05] text-[var(--2pt-black)] group-hover:text-[var(--2pt-green)] transition-colors duration-500 [text-wrap:balance]">
                {next.index} · {next.name}.{" "}
                <span className="text-[var(--2pt-black)]/55">
                  {next.tagline}
                </span>
              </h3>
            </Link>
          </section>

          {/* CTA */}
          <section className="py-20 md:py-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  Need {s.name.toLowerCase()}?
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
