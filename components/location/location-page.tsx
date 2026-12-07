import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld"
import { INDUSTRIES, CASES, inIndustry } from "@/lib/cases"
import { CaseList, FaqList, PAGE_UPDATED, SectionHead, eyebrow, faqSchema, heading as h2 } from "@/components/location/blocks"
import { serviceTone } from "@/lib/work-tones"
import { SITE_URL, ORG_NAME } from "@/lib/site"
import type { Location } from "@/lib/locations"
import { TOPICS } from "@/lib/topics"


const STAGES = [
  { name: "Discover", when: "Weeks 1 to 2", line: "We audit the function, the stack and the market until the real picture is clear." },
  { name: "Define", when: "Weeks 2 to 4", line: "The brief, the measurement model and a build plan your CFO can read." },
  { name: "Design", when: "Weeks 4 to 10", line: "Creative, media and software, built together by one team inside your stack." },
  { name: "Deploy", when: "Week 10 on", line: "Shipped live, run with you, then handed over with training and documentation." },
]

const PRINCIPLES = [
  {
    title: "One team, not a roster.",
    body: "Strategy, creative, media and engineering sit in one team on one brief. Nothing gets lost between agencies, and the media plan is built with the creative it has to carry.",
  },
  {
    title: "AI inside the work.",
    body: "We build the tools as well as the campaigns: creative scoring, media agents, dashboards that show what is really working. We are a member of Anthropic’s Claude Partner Network.",
  },
  {
    title: "You own what we build.",
    body: "Creative, code, data and dashboards live in your stack and stay there. At handover we document everything and train the team that will run it.",
  },
]

export function locationMetadata(loc: Location): Metadata {
  const url = `${SITE_URL}/${loc.slug}`
  return {
    title: loc.title,
    description: loc.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${loc.title} · ${ORG_NAME}`,
      description: loc.description,
      images: ["/opengraph-image"],
    },
  }
}


export function LocationPage({ loc }: { loc: Location }) {
  const url = `${SITE_URL}/${loc.slug}`
  const byIndustry = INDUSTRIES.map((ind) => ({
    name: ind,
    cases: CASES.filter((c) => inIndustry(c, ind)).slice(0, 4),
  }))
  const a = loc.address

  return (
    <>
      <FloatingNav />
      <JsonLd
        data={[
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: loc.title,
            description: loc.description,
            dateModified: PAGE_UPDATED.iso,
            about: { "@id": `${SITE_URL}#${loc.officeId}` },
            isPartOf: { "@id": `${SITE_URL}#website` },
          },
          {
            "@type": "ProfessionalService",
            "@id": `${SITE_URL}#${loc.officeId}`,
            name: `${ORG_NAME} (2PT), ${loc.city}`,
            description: loc.description,
            url,
            email: "info@twopointtechnologies.com",
            parentOrganization: { "@id": `${SITE_URL}#organization` },
            address: {
              "@type": "PostalAddress",
              streetAddress: [a.building, a.street, a.suite].filter(Boolean).join(", "),
              addressLocality: a.locality,
              ...(a.region ? { addressRegion: a.region } : {}),
              postalCode: a.postalCode,
              addressCountry: a.country,
            },
            hasMap: loc.mapsUrl,
            knowsAbout: loc.offer.map((o) => o.name),
          },
          faqSchema(`${url}#faq`, loc.faqs),
          breadcrumbs([["Home", "/"], [loc.city, `/${loc.slug}`]]),
        ]}
      />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1500px] min-[1920px]:max-w-[1760px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* Hero */}
          <div className={`mb-10 md:mb-14 flex flex-wrap items-center gap-x-3 gap-y-2 ${eyebrow}`}>
            <span className="w-2 h-2 bg-[var(--2pt-black)]/70" />
            <span>{loc.city}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span>{a.street}, {a.area}</span>
          </div>
          <header className="mb-20 md:mb-28 max-w-[1300px]">
            <h1 className={h2} style={{ fontSize: "clamp(42px, 6.6vw, 116px)" }}>
              <span className="block">{loc.h1[0]}</span>
              <span className="block text-[var(--2pt-black)]/45">{loc.h1[1]}</span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] min-[1920px]:text-[22px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[760px]">
              {loc.intro}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ContactCTA variant="dark" arrow="right">
                Start a project
              </ContactCTA>
              <Link
                href="/work"
                className="text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)] transition-colors"
              >
                See the work →
              </Link>
            </div>
          </header>

          {/* What we do */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28">
            <SectionHead kicker={`What we do in ${loc.short}`} title={`Five disciplines, run by one team.`} />
            <ul className="divide-y divide-[var(--2pt-black)]/10 border-y border-[var(--2pt-black)]/10">
              {loc.offer.map((o) => (
                <li key={o.service}>
                  <Link
                    href={`/services/${o.service}`}
                    className="group grid grid-cols-[auto_1fr] md:grid-cols-12 gap-x-5 gap-y-2 py-7 md:py-9 items-baseline hover:bg-[var(--2pt-white)]/70 transition-colors duration-500"
                  >
                    <span aria-hidden className="w-2.5 h-2.5 md:col-span-1" style={{ backgroundColor: serviceTone(o.service).bg }} />
                    <h3 className="md:col-span-4 text-[22px] md:text-[30px] font-semibold tracking-[-0.025em] leading-[1.1]">
                      {o.name} <span className="sr-only">in {loc.city}</span>
                    </h3>
                    <p className="col-span-2 md:col-span-6 text-[15px] md:text-[17px] leading-[1.5] text-[var(--2pt-black)]/70">
                      {o.line}
                    </p>
                    <span aria-hidden className="hidden md:block md:col-span-1 text-right text-[var(--2pt-black)]/35 group-hover:text-[var(--2pt-black)] transition-colors">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Specialisms */}
          <nav aria-label="Specialisms" className="-mt-8 md:-mt-12 pb-20 md:pb-28 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className={eyebrow}>Specialisms</span>
            {TOPICS.map((t) => (
              <Link
                key={t.slug}
                href={`/${t.slug}`}
                className="text-[13px] md:text-[14px] border border-[var(--2pt-black)]/15 px-3.5 py-2 hover:bg-[var(--2pt-black)] hover:text-[var(--2pt-white)] transition-colors duration-300"
              >
                {t.name}
              </Link>
            ))}
          </nav>

          {/* Selected work */}
          <section className="pb-20 md:pb-28">
            <SectionHead kicker={`Selected work`} title={`Results for brands you know.`} />
            <CaseList slugs={loc.caseSlugs} />
          </section>

          {/* Why a studio */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28">
            <SectionHead kicker={`Why brands choose 2PT`} title={`Not a traditional ${loc.city} agency.`} wide />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="border-t border-[var(--2pt-black)]/15 pt-6">
                  <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.02em] leading-[1.15] mb-3">{p.title}</h3>
                  <p className="text-[15px] md:text-[16px] leading-[1.6] text-[var(--2pt-black)]/70">{p.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Industries */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28">
            <SectionHead kicker={`Industries`} title={`Where we do our best work.`} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
              {byIndustry.map((ind) => (
                <div key={ind.name} className="border-t border-[var(--2pt-black)]/15 pt-6">
                  <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.02em] mb-4">{ind.name}</h3>
                  <ul className="space-y-2">
                    {ind.cases.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/work/${c.slug}`} className="text-[15px] text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] underline-offset-4 hover:underline">
                          {c.client}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* How we work */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28">
            <SectionHead kicker={`How we work`} title={`Brief to in-market in about ten weeks.`} />
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
              {STAGES.map((s, i) => (
                <li key={s.name} className="border-t border-[var(--2pt-black)]/15 pt-6">
                  <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45 mb-3">
                    0{i + 1} · {s.when}
                  </p>
                  <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.02em] mb-3">{s.name}</h3>
                  <p className="text-[15px] leading-[1.6] text-[var(--2pt-black)]/70">{s.line}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Office */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28 grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <p className={`${eyebrow} mb-5`}>The {loc.city} studio</p>
              <h2 className={h2} style={{ fontSize: "clamp(32px, 4.4vw, 68px)" }}>
                {a.street}.
              </h2>
            </div>
            <address className="md:col-span-7 not-italic grid grid-cols-1 sm:grid-cols-2 gap-8 text-[15px] md:text-[17px] leading-[1.6]">
              <div>
                <p className={`${eyebrow} mb-3`}>Address</p>
                {a.building ? <p>{a.building}</p> : null}
                <p>{a.street}</p>
                {a.suite ? <p>{a.suite}</p> : null}
                <p>{a.locality}{a.region ? `, ${a.region}` : ""} {a.postalCode}</p>
                <p className="text-[var(--2pt-black)]/55">{a.area}</p>
                <a href={loc.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)]">
                  Open in Maps ↗
                </a>
              </div>
              <div>
                <p className={`${eyebrow} mb-3`}>Contact</p>
                <a href="mailto:info@twopointtechnologies.com" className="[overflow-wrap:anywhere] hover:underline underline-offset-4">
                  info@twopointtechnologies.com
                </a>
                <p className="mt-3 text-[var(--2pt-black)]/55">Monday to Friday, 9am to 6pm</p>
                <Link href={`/${loc.other.slug}`} className="mt-3 inline-block text-[11px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/60 hover:text-[var(--2pt-black)]">
                  Our {loc.other.city} studio →
                </Link>
              </div>
            </address>
          </section>

          {/* FAQ */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28">
            <SectionHead kicker={`Questions`} title={`About 2PT in ${loc.city}.`} />
            <FaqList faqs={loc.faqs} />
            <p className="mt-8 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/40">
              Updated <time dateTime={PAGE_UPDATED.iso}>{PAGE_UPDATED.label}</time> · More answers in the{" "}
              <Link href="/faq" className="underline underline-offset-4 hover:text-[var(--2pt-black)]">FAQ</Link>
            </p>
          </section>

          {/* CTA */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
              <div className="md:col-span-8">
                <p className={`${eyebrow} mb-5`}>Working on something?</p>
                <h2 className={h2} style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}>
                  <span className="block">Tell us what you’re launching.</span>
                  <span className="block text-[var(--2pt-black)]/55">We’ll bring the team.</span>
                </h2>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">
                  Send us a message
                </ContactCTA>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
