import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { JsonLd, breadcrumbs } from "@/components/seo/json-ld"
import { CaseList, FaqList, PAGE_UPDATED, SectionHead, eyebrow, faqSchema, heading } from "@/components/location/blocks"
import { getService } from "@/lib/services"
import { serviceTone } from "@/lib/work-tones"
import { TOPICS, type Topic } from "@/lib/topics"
import { SITE_URL, ORG_NAME } from "@/lib/site"

export function topicMetadata(topic: Topic): Metadata {
  const url = `${SITE_URL}/${topic.slug}`
  return {
    title: topic.title,
    description: topic.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${topic.title} · ${ORG_NAME}`,
      description: topic.description,
      images: ["/opengraph-image"],
    },
  }
}

export function TopicPage({ topic }: { topic: Topic }) {
  const url = `${SITE_URL}/${topic.slug}`
  const services = topic.services.map(getService).filter((s) => s !== undefined)
  const others = TOPICS.filter((t) => t.slug !== topic.slug)

  return (
    <>
      <FloatingNav />
      <JsonLd
        data={[
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: topic.name,
            serviceType: topic.name,
            description: topic.description,
            url,
            provider: { "@id": `${SITE_URL}#organization` },
            areaServed: [
              { "@type": "City", name: "New York" },
              { "@type": "City", name: "London" },
              { "@type": "Country", name: "United States" },
              { "@type": "Country", name: "United Kingdom" },
            ],
          },
          faqSchema(`${url}#faq`, topic.faqs),
          breadcrumbs([["Home", "/"], [topic.name, `/${topic.slug}`]]),
        ]}
      />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1500px] min-[1920px]:max-w-[1760px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* Hero */}
          <div className={`mb-10 md:mb-14 flex flex-wrap items-center gap-x-3 gap-y-2 ${eyebrow}`}>
            <span className="w-2 h-2 bg-[var(--2pt-black)]/70" />
            <span>{topic.name}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span>New York and London</span>
          </div>
          <header className="mb-16 md:mb-24 max-w-[1300px]">
            <h1 className={heading} style={{ fontSize: "clamp(42px, 6.6vw, 116px)" }}>
              <span className="block">{topic.h1[0]}</span>
              <span className="block text-[var(--2pt-black)]/45">{topic.h1[1]}</span>
            </h1>
            <p className="mt-10 text-[17px] md:text-[20px] min-[1920px]:text-[22px] leading-[1.5] text-[var(--2pt-black)]/75 max-w-[760px]">
              {topic.intro}
            </p>
            <div className="mt-10">
              <ContactCTA variant="dark" arrow="right">
                Start a project
              </ContactCTA>
            </div>
          </header>

          {/* Proof numbers */}
          <section aria-label="Results" className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--2pt-black)]/12 divide-y md:divide-y-0 md:divide-x divide-[var(--2pt-black)]/10 mb-20 md:mb-28">
            {topic.stats.map((s) => {
              const body = (
                <>
                  <p className="font-semibold tracking-[-0.04em] leading-none" style={{ fontSize: "clamp(44px, 5vw, 80px)" }}>
                    {s.value}
                  </p>
                  <p className="mt-4 text-[11px] font-mono tracking-[0.18em] uppercase leading-[1.6] text-[var(--2pt-black)]/55 max-w-[320px]">
                    {s.label}
                  </p>
                </>
              )
              return (
                <div key={s.label} className="py-10 md:py-12 md:px-8 first:md:pl-0">
                  {s.caseSlug ? (
                    <Link href={`/work/${s.caseSlug}`} className="block hover:opacity-70 transition-opacity">
                      {body}
                    </Link>
                  ) : (
                    body
                  )}
                </div>
              )
            })}
          </section>

          {/* What we do */}
          <section className="pb-20 md:pb-28">
            <SectionHead kicker="What we do" title="Everything the channel needs, in one team." />
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
              {topic.capabilities.map((c) => (
                <li key={c.title} className="border-t border-[var(--2pt-black)]/15 pt-6">
                  <h3 className="text-[20px] md:text-[23px] font-semibold tracking-[-0.02em] leading-[1.2] mb-3">{c.title}</h3>
                  <p className="text-[15px] md:text-[16px] leading-[1.6] text-[var(--2pt-black)]/70">{c.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-12 text-[15px] md:text-[17px] leading-[1.6] text-[var(--2pt-black)]/75 max-w-[900px]">
              <span className={`${eyebrow} mr-3`}>{topic.stack.label}</span>
              {topic.stack.line}
            </p>
          </section>

          {/* Proof */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28">
            <SectionHead kicker="The work" title="Proof, not promises." />
            <CaseList slugs={topic.caseSlugs} />
          </section>

          {/* FAQ */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28">
            <SectionHead kicker="Questions" title={`${topic.name}: straight answers.`} />
            <FaqList faqs={topic.faqs} />
            <p className="mt-8 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/40">
              Updated <time dateTime={PAGE_UPDATED.iso}>{PAGE_UPDATED.label}</time>
            </p>
          </section>

          {/* Related */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-14 md:pt-20 pb-20 md:pb-28 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <p className={`${eyebrow} mb-4`}>Disciplines</p>
              <ul className="space-y-2.5">
                {services.map((s) => (
                  <li key={s.slug} className="flex items-center gap-3">
                    <span aria-hidden className="w-2 h-2" style={{ backgroundColor: serviceTone(s.slug).bg }} />
                    <Link href={`/services/${s.slug}`} className="text-[16px] hover:underline underline-offset-4">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={`${eyebrow} mb-4`}>Specialisms</p>
              <ul className="space-y-2.5">
                {others.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/${t.slug}`} className="text-[16px] hover:underline underline-offset-4">
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={`${eyebrow} mb-4`}>Studios</p>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/new-york" className="text-[16px] hover:underline underline-offset-4">New York, 447 Broadway</Link>
                </li>
                <li>
                  <Link href="/london" className="text-[16px] hover:underline underline-offset-4">London, 45 Fitzroy Street</Link>
                </li>
              </ul>
            </div>
          </section>

          {/* CTA */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
              <div className="md:col-span-8">
                <p className={`${eyebrow} mb-5`}>Working on something?</p>
                <h2 className={heading} style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}>
                  <span className="block">Bring us the brief.</span>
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
