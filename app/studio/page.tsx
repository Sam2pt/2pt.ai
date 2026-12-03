import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { FloatingNav } from "@/components/ui/floating-nav"
import { ContactCTA } from "@/components/ui/contact-cta"
import { ClientOnlyClock } from "@/components/ui/client-only-clock"

const SITE_URL = "https://2pt.ai"
const PAGE_URL = `${SITE_URL}/studio`

export const metadata: Metadata = {
  title: "Studio. An integrated innovation studio for modern marketing.",
  description:
    "Two Point Technologies is a studio of creatives, strategists and AI engineers working inside enterprise marketing departments. New York and London. Member of the Anthropic Claude Partner Network.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Studio · Two Point Technologies",
    description:
      "An integrated innovation studio for modern marketing. NYC + LDN.",
    images: ["/opengraph-image"],
  },
}

const LEADERSHIP = [
  {
    name: "Sam Gormley",
    role: "Founder & CEO",
    bio: "Two decades across integrated agencies and in-house marketing functions. Writes the operating model.",
    image: "/images/team/sam.jpg",
  },
  {
    name: "Aryana Noorbakhsh",
    role: "Strategy Lead",
    bio: "Leads strategy, delivery and client partnership. Built brands and the systems that run them.",
    image: "/images/team/aryana.jpg",
  },
  {
    name: "Tyler Wider",
    role: "Digital & Brand",
    bio: "Senior creative. Makes the brand work hard, from the quiz on the site to the asset that goes live.",
    image: "/images/team/tyler.jpg",
  },
]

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
        <div className="max-w-[1700px] mx-auto px-6 md:px-12 lg:px-20 pt-32 md:pt-44 pb-24 md:pb-36">
          {/* Hero */}
          <section className="mb-28 md:mb-40">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-8 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              Studio · NYC + LDN
            </p>

            <h1
              className="font-semibold tracking-[-0.03em] leading-[0.92] text-[var(--2pt-black)] [text-wrap:balance] max-w-[1500px]"
              style={{ fontSize: "clamp(42px, 7.8vw, 136px)" }}
            >
              <span className="block">An integrated innovation</span>
              <span className="block text-[var(--2pt-black)]/55">
                studio for{" "}
                <span className="text-[var(--2pt-green)]">modern marketing.</span>
              </span>
            </h1>

            <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
              <div className="md:col-span-5 md:col-start-6 space-y-6 text-[16px] md:text-[19px] leading-[1.55] text-[var(--2pt-black)]/80 max-w-[640px] [text-wrap:pretty]">
                <p>
                  Two Point Technologies is an integrated innovation studio
                  built around modern marketing. Creative, media, brand, data,
                  and the software that runs underneath. Engineers sit inside
                  the pod next to strategists and creatives. Nothing we build
                  is rented. The system ships to you.
                </p>
                <p>
                  Thirty-odd people across New York and London. Senior at
                  every level. Member of the Anthropic Claude Partner
                  Network. The studio has shipped work for Mars, Yamaha,
                  Walmart, Marriott, and a long bench of DTC brands.
                </p>
              </div>
            </div>
          </section>

          {/* Leadership */}
          <section className="mb-28 md:mb-40 border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <div className="flex items-baseline justify-between mb-12 md:mb-16">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
                Leadership · The people you&rsquo;ll meet
              </p>
              <p className="text-[10px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-black)]/40">
                03 / 30
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
              {LEADERSHIP.map((p) => (
                <article key={p.name} className="group">
                  <div
                    className="relative w-full overflow-hidden mb-6"
                    style={{ aspectRatio: "4/5" }}
                  >
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="text-[22px] md:text-[26px] font-medium tracking-[-0.02em] text-[var(--2pt-black)]">
                      {p.name}
                    </h3>
                    <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45">
                      {p.role}
                    </span>
                  </div>
                  <p className="text-[14px] md:text-[15px] leading-[1.55] text-[var(--2pt-black)]/65 max-w-[360px]">
                    {p.bio}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-12 md:mt-16 text-[14px] md:text-[15px] text-[var(--2pt-black)]/55 max-w-[640px]">
              The rest of the team: engineers, strategists, creatives,
              deployment leads, data engineers. All senior. All shipping.
            </p>
          </section>

          {/* Principles */}
          <section className="mb-28 md:mb-40 border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
              <div>
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-6">
                  Principles · How we work
                </p>
                <h2
                  className="font-medium tracking-[-0.025em] leading-[1.02] text-[var(--2pt-black)] [text-wrap:balance] max-w-[1100px]"
                  style={{ fontSize: "clamp(36px, 5vw, 76px)" }}
                >
                  Six rules we don&rsquo;t break.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
              {PRINCIPLES.map((p) => (
                <article key={p.index} className="flex gap-6">
                  <span
                    className="text-[11px] font-mono tabular-nums tracking-[0.25em] text-[var(--2pt-black)]/40 pt-2 shrink-0"
                  >
                    — {p.index}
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

          {/* Offices */}
          <section className="mb-28 md:mb-40 border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <div className="mb-14 md:mb-20">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-6">
                Offices · Two cities, one studio
              </p>
              <h2
                className="font-medium tracking-[-0.025em] leading-[1.02] text-[var(--2pt-black)] [text-wrap:balance] max-w-[1200px]"
                style={{ fontSize: "clamp(36px, 5vw, 76px)" }}
              >
                We work across the time zones that run marketing.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
              {OFFICES.map((o) => (
                <OfficeCard key={o.city} office={o} />
              ))}
            </div>
          </section>

          {/* Credentials strip */}
          <section className="mb-28 md:mb-40 border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-12">
              Credentials · The quick facts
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

          {/* CTA */}
          <section className="border-t border-[var(--2pt-black)]/10 pt-20 md:pt-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-end">
              <div className="md:col-span-8">
                <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-6">
                  Work with the studio
                </p>
                <h2
                  className="font-medium tracking-[-0.03em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]"
                  style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}
                >
                  <span className="block">Bring us a brief.</span>
                  <span className="block text-[var(--2pt-black)]/55">
                    A coffee in NYC or LDN.
                  </span>
                </h2>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <ContactCTA variant="dark" arrow="right">
                  Book a call
                </ContactCTA>
              </div>
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
              <Link
                href="/work"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Work
              </Link>
              <Link
                href="/services"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Services
              </Link>
              <Link
                href="/playbook"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → Playbook
              </Link>
              <a
                href="mailto:info@twopointtechnologies.com"
                className="hover:text-[var(--2pt-black)] transition-colors duration-500"
              >
                → info@twopointtechnologies.com
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

function OfficeCard({ office }: { office: (typeof OFFICES)[number] }) {
  return (
    <article className="group">
      <div className="flex items-baseline gap-5 mb-6">
        <OfficeClock tz={office.tz} />
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/45">
          {office.neighbourhood}
        </span>
      </div>
      <h3
        className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)]"
        style={{ fontSize: "clamp(56px, 8vw, 128px)" }}
      >
        {office.city}.
      </h3>
      <p className="mt-6 text-[15px] md:text-[17px] leading-[1.5] text-[var(--2pt-black)]/70 max-w-[380px]">
        {office.address}
      </p>
    </article>
  )
}

function OfficeClock({ tz }: { tz: string }) {
  return (
    <span className="text-[11px] font-mono tabular-nums tracking-[0.2em] uppercase text-[var(--2pt-green)]">
      <ClientOnlyClock tz={tz} />
    </span>
  )
}
