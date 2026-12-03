import type { Metadata } from "next"
import Link from "next/link"
import { GLOSSARY, GLOSSARY_GROUPS } from "@/lib/glossary"
import { FloatingNav } from "@/components/ui/floating-nav"
import { TONES, type Tone } from "@/lib/palette"
import { ContactCTA } from "@/components/ui/contact-cta"

/**
 * /glossary. The page-of-record for the studio's vocabulary. Each term is a
 * semantic <article> with a stable anchor, and the page emits its own
 * DefinedTermSet JSON-LD scoped to /glossary.
 */

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/glossary`

const DESCRIPTION =
  "Plain definitions of the terms behind market activation. Integrated innovation studio, go-to-market, creative systems, retail media, shopper marketing, GEO, customer intelligence, incrementality and agentic systems."

export const metadata: Metadata = {
  title: "Glossary. The language of market activation",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "Glossary. The language of market activation",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
}

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "@id": `${PAGE_URL}#glossary`,
  name: "Two Point Technologies. Glossary",
  description: DESCRIPTION,
  url: PAGE_URL,
  inLanguage: "en-US",
  isPartOf: { "@id": `${SITE_URL}#website` },
  hasDefinedTerm: GLOSSARY.map((t) => ({
    "@type": "DefinedTerm",
    "@id": `${PAGE_URL}#${t.id}`,
    name: t.term,
    alternateName: t.alsoKnownAs,
    description: t.shortDef,
    url: `${PAGE_URL}#${t.id}`,
    inDefinedTermSet: `${PAGE_URL}#glossary`,
  })),
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Two Point Technologies", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Glossary", item: PAGE_URL },
  ],
}

const pad = (n: number) => n.toString().padStart(2, "0")
const GROUP_TONES: Tone[] = [TONES.cobaltPink, TONES.chartreusePlum, TONES.forestMint, TONES.oxbloodLilac]
const toneFor = (g: string) => GROUP_TONES[Math.max(0, GLOSSARY_GROUPS.indexOf(g as (typeof GLOSSARY_GROUPS)[number])) % GROUP_TONES.length]
const indexOf = new Map(GLOSSARY.map((t, i) => [t.id, i + 1]))

export default function GlossaryPage() {
  return (
    <>
      <FloatingNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [definedTermSetSchema, breadcrumbSchema],
          }),
        }}
      />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-32 md:pt-44 pb-24 md:pb-36">
          <header className="max-w-[900px] mb-16 md:mb-24">
            <p className="flex items-center gap-3 mb-8 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              Glossary
            </p>
            <h1 className="text-[42px] md:text-[72px] font-medium tracking-[-0.035em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]">
              The language of{" "}
              <span className="text-[var(--2pt-green)]">market activation.</span>
            </h1>
            <p className="mt-8 text-[16px] md:text-[18px] leading-[1.6] text-[var(--2pt-black)]/65 max-w-[620px] [text-wrap:pretty]">
              The terms the studio uses every day, defined plainly. Each entry
              opens with a general definition, so it holds up whether or not
              you work with us.
            </p>
          </header>

          {/* Index, grouped */}
          <nav
            aria-label="Glossary terms"
            className="mb-20 md:mb-28 border-y border-[var(--2pt-black)]/10 py-8 md:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8"
          >
            {GLOSSARY_GROUPS.map((g) => (
              <div key={g}>
                <p
                  className="mb-4 inline-block px-2.5 py-1.5 text-[10px] font-mono tracking-[0.25em] uppercase"
                  style={{ backgroundColor: toneFor(g).bg, color: toneFor(g).ink }}
                >
                  {g}
                </p>
                <ul className="space-y-1.5">
                  {GLOSSARY.filter((t) => t.group === g).map((t) => (
                    <li key={t.id} className="flex items-baseline gap-3">
                      <span className="shrink-0 w-5 text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/30">
                        {pad(indexOf.get(t.id) ?? 0)}
                      </span>
                      <a
                        href={`#${t.id}`}
                        className="text-[14px] leading-[1.4] text-[var(--2pt-black)]/75 hover:text-[var(--2pt-black)] transition-colors duration-500"
                      >
                        {t.term}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Terms, grouped */}
          {GLOSSARY_GROUPS.map((g) => (
            <section key={g} aria-label={g} className="mb-16 md:mb-24 last:mb-0">
              <div
                className="flex items-end justify-between gap-6 px-6 md:px-8 py-7 md:py-9"
                style={{ backgroundColor: toneFor(g).bg, color: toneFor(g).ink }}
              >
                <h2 className="text-[28px] md:text-[40px] font-medium tracking-[-0.03em] leading-[1.0]">
                  {g}
                </h2>
                <span className="shrink-0 text-[10px] md:text-[11px] font-mono tabular-nums tracking-[0.25em] uppercase">
                  {GLOSSARY.filter((t) => t.group === g).length} terms
                </span>
              </div>
              <div className="divide-y divide-[var(--2pt-black)]/10">
                {GLOSSARY.filter((t) => t.group === g).map((t) => (
                  <article
                    key={t.id}
                    id={t.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-12 py-12 md:py-16 scroll-mt-28"
                  >
                    <div className="md:col-span-4">
                      <span className="block mb-3 text-[10px] font-mono tracking-[0.25em] tabular-nums text-[var(--2pt-green)]">
                        {pad(indexOf.get(t.id) ?? 0)}
                      </span>
                      <h3 className="text-[24px] md:text-[28px] font-medium tracking-[-0.025em] leading-[1.15] text-[var(--2pt-black)] [text-wrap:balance]">
                        {t.term}
                      </h3>
                      {t.alsoKnownAs?.length ? (
                        <p className="mt-4 text-[13px] leading-[1.5] text-[var(--2pt-black)]/50">
                          <span className="block mb-1 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/40">
                            Also known as
                          </span>
                          {t.alsoKnownAs.join(" · ")}
                        </p>
                      ) : null}
                    </div>

                    <div className="md:col-span-8">
                      <p className="text-[18px] md:text-[21px] font-medium tracking-[-0.01em] leading-[1.4] text-[var(--2pt-black)]/90 [text-wrap:pretty]">
                        {t.shortDef}
                      </p>
                      <p className="mt-5 text-[15px] md:text-[16px] leading-[1.7] text-[var(--2pt-black)]/70 [text-wrap:pretty]">
                        {t.longDef}
                      </p>
                      {t.relatedTerms?.length ? (
                        <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[11px] font-mono tracking-[0.18em] uppercase">
                          <span className="text-[var(--2pt-black)]/35">Related</span>
                          {t.relatedTerms.map((rid) => {
                            const target = GLOSSARY.find((x) => x.id === rid)
                            if (!target) return null
                            return (
                              <a
                                key={rid}
                                href={`#${rid}`}
                                className="text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] border-b border-[var(--2pt-black)]/15 hover:border-[var(--2pt-black)] pb-0.5 transition-colors duration-500"
                              >
                                {target.term}
                              </a>
                            )
                          })}
                        </div>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}

          {/* CTA */}
          <section
            aria-label="Start a project"
            className="mt-24 md:mt-36 border-t border-[var(--2pt-black)]/10 pt-16 md:pt-24"
          >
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
                <ContactCTA variant="dark" arrow="right">
                  Send us a message
                </ContactCTA>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
              <Link href="/work" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                The work →
              </Link>
              <Link href="/faq" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                FAQ →
              </Link>
              <Link href="/playbook" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                The Playbook →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
