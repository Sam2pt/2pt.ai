import type { Metadata } from "next"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ClientOnlyClock } from "@/components/ui/client-only-clock"

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/studio`

export const metadata: Metadata = {
  title: "Studio. The integrated innovation studio for the intelligent age.",
  description:
    "Two Point Technologies is a studio of marketers, creatives and AI engineers working inside enterprise marketing departments. New York and London. Member of the Anthropic Claude Partner Network.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Studio · Two Point Technologies",
    description:
      "Integrated innovation studio for the intelligent age. NYC + LDN.",
    images: ["/opengraph-image"],
  },
}

const PRINCIPLES = [
  {
    index: "01",
    title: "The system ships to the client.",
    body:
      "Every engagement ends in production software the client owns. No subscription lock-in. No AOR dependency.",
  },
  {
    index: "02",
    title: "Strategy and craft on day one.",
    body:
      "Strategy, creative, media and engineering sit in the same pod. There is no handoff between the thinking and the making.",
  },
  {
    index: "03",
    title: "Method stable, tools fluid.",
    body:
      "The AI stack changes every quarter. The way we work does not. The studio is built so we can swap models without rewriting the method.",
  },
  {
    index: "04",
    title: "Specific nouns, fewer words.",
    body:
      "Forward-deployed pods, not small AI teams. Retail-media creative scoring, not generative tooling. The right word first.",
  },
  {
    index: "05",
    title: "Numbers over narrative.",
    body:
      "What actually moved the P&L. Reported, then cross-checked against the bank statement. We trust the till.",
  },
  {
    index: "06",
    title: "Vertical, not horizontal.",
    body:
      "Marketing, advertising and communications. One category, end to end. We do not deploy AI for legal or HR.",
  },
]

const OFFICES = [
  {
    city: "New York",
    address: "447 Broadway, NY 10013",
    tz: "America/New_York",
    neighbourhood: "SoHo · NYC",
  },
  {
    city: "London",
    address: "45 Fitzroy Street, Fitzrovia W1D 3BW",
    tz: "Europe/London",
    neighbourhood: "Fitzrovia · LDN",
  },
]

const CREDENTIALS = [
  { label: "Partnership", value: "Anthropic Claude Partner Network" },
  { label: "Founded", value: "2017" },
  { label: "Headcount", value: "≈ 30" },
  { label: "Offices", value: "NYC · LDN" },
  { label: "Vertical", value: "Marketing, advertising, communications" },
  { label: "Language", value: "English" },
]

export default function StudioPage() {
  return (
    <>
      <FloatingNav />
      <main className="relative min-h-screen bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <div className="max-w-[1700px] mx-auto px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-24 md:pb-36">
          {/* System header */}
          <div className="flex items-center justify-between mb-16 md:mb-20 border-b border-[var(--2pt-black)]/12 pb-4">
            <div className="flex items-center gap-3 text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              <span className="text-[var(--2pt-black)]/35">file</span>
              <span>/ studio /</span>
              <span className="text-[var(--2pt-black)]/85">NYC + LDN</span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40">
              Studio view
            </span>
          </div>

          {/* Offices at the top */}
          <section className="mb-24 md:mb-32 grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20">
            {OFFICES.map((o) => (
              <OfficeCard key={o.city} office={o} />
            ))}
          </section>

          {/* Who we are (intro) */}
          <section className="mb-24 md:mb-32 border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
              <div className="md:col-span-5">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
                  Who we are
                </p>
                <h1
                  className="font-semibold tracking-[-0.03em] leading-[0.92] text-[var(--2pt-black)] [text-wrap:balance]"
                  style={{ fontSize: "clamp(40px, 5.6vw, 92px)" }}
                >
                  The integrated innovation studio{" "}
                  <span className="text-[var(--2pt-black)]/55">for the</span>{" "}
                  <span className="text-[var(--2pt-green)]">intelligent age.</span>
                </h1>
              </div>
              <div className="md:col-span-7 space-y-6 text-[17px] md:text-[20px] leading-[1.55] text-[var(--2pt-black)]/80 max-w-[720px] [text-wrap:pretty]">
                <p>
                  Two Point Technologies is a studio of marketers, creatives
                  and AI engineers working inside enterprise marketing
                  departments. Strategy, creative, media, brand, data, and the
                  software that runs underneath.
                </p>
                <p>
                  Thirty-odd people across New York and London. Senior at
                  every level. Member of the Anthropic Claude Partner
                  Network. Shipped work for Mars, Yamaha, Fortnum & Mason,
                  Barker Beds, Harken, NCR, Pedigree, Dreamies and
                  Declaration Partners.
                </p>
              </div>
            </div>
          </section>

          {/* Six rules */}
          <section className="mb-24 md:mb-32 border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <div className="mb-12 md:mb-16">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-5">
                Principles
              </p>
              <h2
                className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
                style={{ fontSize: "clamp(36px, 5vw, 76px)" }}
              >
                Six rules we don&rsquo;t break.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
              {PRINCIPLES.map((p) => (
                <article key={p.index} className="flex gap-6">
                  <span className="text-[11px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-black)]/40 pt-2 shrink-0">
                    {p.index}
                  </span>
                  <div>
                    <h3 className="text-[22px] md:text-[28px] font-medium tracking-[-0.02em] leading-[1.15] text-[var(--2pt-black)] [text-wrap:balance]">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-[15px] md:text-[17px] leading-[1.55] text-[var(--2pt-black)]/70 max-w-[520px]">
                      {p.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Credentials at the bottom */}
          <section className="border-t border-[var(--2pt-black)]/12 pt-16 md:pt-20">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-12">
              Credentials
            </p>
            <dl className="grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-10">
              {CREDENTIALS.map((c) => (
                <div key={c.label}>
                  <dt className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45 mb-3">
                    {c.label}
                  </dt>
                  <dd className="text-[18px] md:text-[22px] font-medium tracking-[-0.015em] text-[var(--2pt-black)] [text-wrap:balance]">
                    {c.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
    </>
  )
}

function OfficeCard({ office }: { office: (typeof OFFICES)[number] }) {
  return (
    <article>
      <div className="flex items-baseline gap-5 mb-6">
        <span className="text-[11px] font-mono tabular-nums tracking-[0.2em] uppercase text-[var(--2pt-green)]">
          <ClientOnlyClock tz={office.tz} />
        </span>
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
          {office.neighbourhood}
        </span>
      </div>
      <h2
        className="font-semibold tracking-[-0.035em] leading-[0.92] text-[var(--2pt-black)]"
        style={{ fontSize: "clamp(64px, 9vw, 160px)" }}
      >
        {office.city}.
      </h2>
      <p className="mt-6 text-[15px] md:text-[17px] leading-[1.5] text-[var(--2pt-black)]/70 max-w-[380px]">
        {office.address}
      </p>
    </article>
  )
}
