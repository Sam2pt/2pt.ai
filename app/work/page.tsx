import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { CASES } from "@/lib/cases"
import { caseTone } from "@/lib/work-tones"
import { CaseVisual } from "@/components/work/case-visual"
import { TONES } from "@/lib/palette"

// Each case carries its own two-tone pair (lib/work-tones) on the metric band.

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/work`

export const metadata: Metadata = {
  title: "Work. Case studies from 2pt.",
  description:
    "Selected work from Two Point Technologies, the integrated innovation studio. Brands taken from brief to in-market across strategy, creative, media and performance, customer intelligence and technology.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Work. Case studies from 2pt.",
    description:
      "Brands taken from brief to in-market by Two Point Technologies.",
    images: ["/opengraph-image"],
  },
}

export default function WorkIndexPage() {
  const cases = CASES

  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1500px] min-[1920px]:max-w-[1760px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* Clean eyebrow */}
          <div className="mb-10 md:mb-14 flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60">
            <span className="w-2 h-2" style={{ backgroundColor: TONES.aubergineLime.bg, boxShadow: `inset 0 0 0 2px ${TONES.aubergineLime.ink}` }} />
            <span>Work</span>
          </div>

          {/* Bold hero */}
          <header className="mb-20 md:mb-28 max-w-[1300px]">
            <h1
              className="font-semibold tracking-[-0.045em] leading-[0.95] text-[var(--2pt-black)] [text-wrap:balance]"
              style={{ fontSize: "clamp(56px, 11vw, 180px)" }}
            >
              <span className="block">The work</span>
              <span className="block mt-[0.16em]"><span className="[box-decoration-break:clone] [-webkit-box-decoration-break:clone] px-[0.08em] leading-[1.04]" style={{ backgroundColor: TONES.aubergineLime.bg, color: TONES.aubergineLime.ink }}>the brands own.</span></span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] min-[1920px]:text-[22px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[700px]">
              Selected work from the studio. Strategy, creative, media and the
              software underneath, taken from brief to in-market. Everything we
              build stays with the brand.
            </p>
          </header>

          {/* One grid, every case named. */}
          {/* With an odd count, the last card spans both tablet columns so no row is ragged. */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 min-[1920px]:gap-8">
            {cases.map((c, i) => (
              <CasePanel key={c.slug} case={c} feature={i === cases.length - 1 && cases.length % 2 === 1} />
            ))}
          </div>

          {/* CTA band */}
          <section className="mt-28 md:mt-36 border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
              <div className="md:col-span-8">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45 mb-5">
                  Start a project
                </p>
                <h2
                  className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
                  style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}
                >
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
              <Link href="/services" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                Services →
              </Link>
              <Link href="/studio" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                Studio →
              </Link>
              <Link href="/insights" className="hover:text-[var(--2pt-black)] transition-colors duration-500">
                Insights →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

function CasePanel({
  case: c,
  feature = false,
}: {
  case: (typeof CASES)[number]
  feature?: boolean
}) {
  const heroMetric = c.metrics[0]
  const tone = caseTone(c.slug)
  return (
    <Link
      href={`/work/${c.slug}`}
      aria-label={`Open the ${c.client} case study`}
      className={`group flex flex-col h-full overflow-hidden transition-transform duration-500 hover:-translate-y-1 ${
        feature ? "md:col-span-2 lg:col-span-1" : ""
      }`}
    >
      <CaseVisual
        src={c.imageSrc}
        alt={c.client}
        slug={c.slug}
        variant="card"
        position={c.imagePosition}
        sizes={feature ? "(max-width: 1024px) 100vw, 33vw" : "(max-width: 768px) 100vw, 33vw"}
        aspectClassName={feature ? "aspect-[4/5] md:aspect-[16/9] lg:aspect-[4/5]" : undefined}
        frameClassName={
          feature
            ? "top-[12%] right-[12%] bottom-0 left-[12%] md:top-[10%] md:right-[8%] md:left-[46%] lg:top-[12%] lg:right-[12%] lg:left-[12%]"
            : undefined
        }
      />

      <div className="flex-1 flex flex-col" style={{ backgroundColor: tone.bg, color: tone.ink }}>
      <div className="flex-1 p-5 md:p-6">
        <h3 className="text-[24px] md:text-[30px] min-[1920px]:text-[34px] font-medium tracking-[-0.025em] leading-[1.05] [text-wrap:balance]">
          {c.client}
        </h3>
        <p className="mt-2 text-[14px] md:text-[15px] leading-[1.4] [text-wrap:balance]">
          {c.title}
        </p>
      </div>

      <div
        className="mx-5 md:mx-6 py-4 md:py-5 flex items-end justify-between gap-4 border-t"
        style={{ borderColor: `color-mix(in srgb, ${tone.ink} 35%, transparent)` }}
      >
        {heroMetric ? (
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="text-[26px] md:text-[30px] font-semibold tabular-nums tracking-[-0.025em] leading-none whitespace-nowrap">
              {heroMetric.value}
            </span>
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase leading-[1.35]">
              {heroMetric.label}
            </span>
          </div>
        ) : (
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase">
            {c.sector}
          </span>
        )}
        <span
          aria-hidden
          className="shrink-0 whitespace-nowrap text-[11px] font-mono tracking-[0.2em] uppercase transition-transform duration-500 group-hover:translate-x-1"
        >
          Open →
        </span>
      </div>
      </div>
    </Link>
  )
}
