import type { Metadata } from "next"
import Link from "next/link"
import { FAQ, FAQ_CATEGORIES, type FAQItem } from "@/lib/faq"
import { FloatingNav } from "@/components/ui/floating-nav"
import { TONES, type Tone } from "@/lib/palette"
import { ContactCTA } from "@/components/ui/contact-cta"

// Each answer is quoted alone by search and AI assistants, so it must stand alone.

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/faq`

export const metadata: Metadata = {
  title: "FAQ. Market activation, engagements, ownership and cost",
  description:
    "Straight answers from 2PT, the integrated innovation studio for the intelligent age. What market activation means, how engagements run, what they cost, who owns the work, and how we handle retail media, GEO and AI.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "FAQ · Two Point Technologies",
    description:
      "How 2PT takes brands from brief to in-market: engagements, timelines, cost, ownership, retail media, GEO and AI.",
    images: ["/opengraph-image"],
  },
}

// FAQPage JSON-LD scoped to /faq itself.
const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}#faq`,
  url: PAGE_URL,
  inLanguage: "en-US",
  isPartOf: { "@id": `${SITE_URL}#website` },
  about: { "@id": `${SITE_URL}#organization` },
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    "@id": `${PAGE_URL}#${f.id}`,
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Two Point Technologies",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "FAQ",
      item: PAGE_URL,
    },
  ],
}

const SECTION_TONES: Tone[] = [
  TONES.aubergineLime,
  TONES.butterCobalt,
  TONES.forestMint,
  TONES.pinkTomato,
  TONES.navyOrange,
  TONES.tealPeach,
]

function groupByCategory(items: FAQItem[]) {
  return FAQ_CATEGORIES.map((cat) => ({
    label: cat.label,
    items: items.filter((i) => i.category === cat.id),
  }))
    .filter((s) => s.items.length > 0)
    .map((s, i) => ({ ...s, index: i, tone: SECTION_TONES[i % SECTION_TONES.length] }))
}

export default function FAQPage() {
  const sections = groupByCategory(FAQ)

  return (
    <>
      <FloatingNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [faqPageSchema, breadcrumbSchema],
          }),
        }}
      />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 pt-32 md:pt-44 pb-32 md:pb-48">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
              FAQ
            </span>
          </div>

          {/* Title */}
          <header className="max-w-[920px] mb-16 md:mb-24">
            <h1 className="text-[40px] md:text-[72px] font-medium tracking-[-0.035em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]">
              Straight answers.{" "}
              <span className="text-[var(--2pt-black)]/55">
                How we take brands from brief to{" "}
                <span className="text-[var(--2pt-green)]">in-market.</span>
              </span>
            </h1>
            <p className="mt-8 text-[16px] md:text-[18px] leading-[1.55] text-[var(--2pt-black)]/65 max-w-[600px]">
              What market activation means, how an engagement runs, what it
              costs and who owns the work at the end.
            </p>
          </header>

          {/* Section nav */}
          <nav
            aria-label="FAQ categories"
            className="mb-20 md:mb-28 border-t border-b border-[var(--2pt-black)]/10 py-5"
          >
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-black)]/55">
              {sections.map((s) => (
                <li key={s.label}>
                  <a
                    href={`#${slugify(s.label)}`}
                    className="hover:text-[var(--2pt-black)] transition-colors duration-500"
                  >
                    <span
                      aria-hidden
                      className="inline-block w-2 h-2 mr-2.5 align-[1px]"
                      style={{ backgroundColor: s.tone.bg, boxShadow: `inset 0 0 0 2px ${s.tone.ink}` }}
                    />
                    {s.label}
                    <span className="ml-2 text-[var(--2pt-black)]/30 tabular-nums">
                      {s.items.length.toString().padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sections */}
          <div className="space-y-24 md:space-y-32">
            {sections.map((s) => (
              <section
                key={s.label}
                id={slugify(s.label)}
                aria-labelledby={`heading-${slugify(s.label)}`}
              >
                <div
                  className="mb-2 flex items-end justify-between gap-6 px-6 md:px-8 py-7 md:py-9"
                  style={{ backgroundColor: s.tone.bg, color: s.tone.ink }}
                >
                  <h2
                    id={`heading-${slugify(s.label)}`}
                    className="text-[28px] md:text-[40px] font-medium tracking-[-0.03em] leading-[1.0] [text-wrap:balance]"
                  >
                    {s.label}
                  </h2>
                  <span className="shrink-0 text-[10px] md:text-[11px] font-mono tabular-nums tracking-[0.25em] uppercase">
                    {String(s.index + 1).padStart(2, "0")} · {s.items.length} questions
                  </span>
                </div>

                <dl className="divide-y divide-[var(--2pt-black)]/10">
                  {s.items.map((item) => (
                    <div
                      key={item.id}
                      id={item.id}
                      className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-10 md:py-12 scroll-mt-32"
                    >
                      <dt className="md:col-span-5">
                        <h3 className="text-[19px] md:text-[22px] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--2pt-black)]">
                          {item.question}
                        </h3>
                      </dt>
                      <dd className="md:col-span-7 text-[15px] md:text-[16px] leading-[1.65] text-[var(--2pt-black)]/72">
                        {item.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>

          {/* CTA strip */}
          <section
            aria-label="Talk to us"
            className="mt-32 md:mt-44 border-t border-[var(--2pt-black)]/10 pt-16 md:pt-24"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="md:col-span-7">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-4">
                  Start a project
                </p>
                <h2 className="text-[34px] md:text-[52px] font-medium tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)]">
                  <span className="block">Bring us the brief.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    We&rsquo;ll take it to market.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-5 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">Send us a message</ContactCTA>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
              <Link
                href="/glossary"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Glossary
              </Link>
              <Link
                href="/services"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Services
              </Link>
              <Link
                href="/work"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Work
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}
