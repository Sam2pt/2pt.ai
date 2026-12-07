import Link from "next/link"
import { CaseVisual } from "@/components/work/case-visual"
import { cardMetric, getCase, type CaseStudy } from "@/lib/cases"

/** Shared building blocks for the city and topic landing pages. */

/** Bump when landing page content changes. Shown on the page and in schema. */
export const PAGE_UPDATED = { iso: "2026-12-07", label: "December 2026" }

export const eyebrow = "text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/50"
export const heading = "font-semibold tracking-[-0.035em] leading-[0.98] text-[var(--2pt-black)] [text-wrap:balance]"
export const sectionSize = { fontSize: "clamp(32px, 4.4vw, 68px)" }

export function SectionHead({ kicker, title, wide = false }: { kicker: string; title: string; wide?: boolean }) {
  return (
    <>
      <p className={`${eyebrow} mb-5`}>{kicker}</p>
      <h2 className={`${heading} mb-12 md:mb-16 ${wide ? "max-w-[1000px]" : "max-w-[900px]"}`} style={sectionSize}>
        {title}
      </h2>
    </>
  )
}

/** Case rows with thumbnail, title and the card metric. */
export function CaseList({ slugs }: { slugs: string[] }) {
  const cases = slugs.map(getCase).filter(Boolean) as CaseStudy[]
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[var(--2pt-black)]/10">
      {cases.map((c) => {
        const m = cardMetric(c)
        return (
          <li key={c.slug} className="border-b border-[var(--2pt-black)]/10">
            <Link href={`/work/${c.slug}`} className="group grid grid-cols-[72px_1fr] md:grid-cols-[96px_1fr] gap-5 md:gap-7 items-center py-6">
              <CaseVisual src={c.imageSrc} alt={c.client} slug={c.slug} variant="thumb" position={c.imagePosition} sizes="96px" />
              <div className="min-w-0">
                <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-1.5">{c.client}</p>
                <p className="text-[17px] md:text-[19px] font-medium tracking-[-0.015em] leading-[1.25] group-hover:underline underline-offset-4 decoration-1 [text-wrap:balance]">
                  {c.title}
                </p>
                {m ? (
                  <p className="mt-2 text-[13px] text-[var(--2pt-black)]/60">
                    <span className="font-semibold text-[var(--2pt-black)]">{m.value}</span> {m.label.toLowerCase()}
                  </p>
                ) : null}
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Visible FAQ list. Pair with FAQPage schema built from the same items. */
export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <dl className="divide-y divide-[var(--2pt-black)]/10 border-y border-[var(--2pt-black)]/10">
      {faqs.map((f) => (
        <div key={f.q} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-10 py-7 md:py-9">
          <dt className="md:col-span-5 text-[18px] md:text-[21px] font-semibold tracking-[-0.015em] leading-[1.3]">{f.q}</dt>
          <dd className="md:col-span-7 text-[15px] md:text-[17px] leading-[1.6] text-[var(--2pt-black)]/72">{f.a}</dd>
        </div>
      ))}
    </dl>
  )
}

export function faqSchema(id: string, faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}
