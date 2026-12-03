import Link from "next/link"

/**
 * Studio — the "about us" moment on the homepage.
 *
 * Reframes 2PT the way a reader of a traditional integrated-marketing-agency
 * site would expect: team, offices, partners, credentials. The AI positioning
 * stays; it reads as the method that makes an agency practice modern, not as
 * a replacement for that practice.
 *
 * Structure:
 *   [eyebrow]
 *   [two-part headline]
 *   [intro paragraph]
 *   [three credentials panel]   — Experience · Cities · Partner
 *   [team composition strip]    — how the pods are made up
 */

const CREDENTIALS = [
  {
    label: "Agency craft",
    value: "20+",
    unit: "years",
    body:
      "Senior partners with two decades inside integrated agencies, retail media networks and in-house marketing functions.",
  },
  {
    label: "Two cities",
    value: "NYC",
    unit: "LDN",
    body:
      "New York (447 Broadway) and London (45 Fitzroy Street). One studio across two time zones, built around real-time collaboration.",
  },
  {
    label: "Partner network",
    value: "Claude",
    unit: "Anthropic",
    body:
      "Member of the Anthropic Claude Partner Network. Production systems built on Claude as the foundation model layer.",
  },
]

const POD_COMPOSITION = [
  { role: "AI engineers", note: "Forward-deployed inside the client stack." },
  { role: "Marketing specialists", note: "Strategy, creative, media, brand." },
  { role: "Data engineers", note: "CDP, retail-media and attribution pipelines." },
  { role: "Compliance leads", note: "Claims review and brand-safety controls." },
]

export function StudioSection() {
  return (
    <section
      id="studio"
      aria-label="Studio"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-32 md:py-48 px-8 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55">
            <span className="text-[var(--2pt-black)]/30 mr-2">Studio</span>
            Agency craft, modern wiring
          </span>
        </div>

        {/* Headline + lede */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end mb-20 md:mb-28">
          <h2 className="md:col-span-8 text-[44px] md:text-[72px] lg:text-[80px] font-medium tracking-[-0.03em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance]">
            <span className="block">A studio where</span>
            <span className="block text-[var(--2pt-black)]/55">
              agency craft meets
            </span>
            <span className="block">
              <span className="text-[var(--2pt-green)]">AI engineering.</span>
            </span>
          </h2>

          <p className="md:col-span-4 text-[15px] md:text-[16px] leading-[1.7] text-[var(--2pt-black)]/65 max-w-[380px] [text-wrap:pretty]">
            We are marketers, creatives and engineers who have run integrated
            campaigns at agency scale. Now we build the production AI that runs
            inside the next generation of marketing departments.
          </p>
        </div>

        {/* Credentials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--2pt-black)]/10 border border-[var(--2pt-black)]/10 mb-20 md:mb-28">
          {CREDENTIALS.map((c) => (
            <div
              key={c.label}
              className="bg-[var(--2pt-white)] p-8 md:p-12 flex flex-col"
            >
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-10">
                {c.label}
              </span>
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-[44px] md:text-[56px] font-medium tracking-[-0.035em] leading-none text-[var(--2pt-black)]">
                  {c.value}
                </span>
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/45">
                  {c.unit}
                </span>
              </div>
              <p className="text-[14px] md:text-[15px] leading-[1.6] text-[var(--2pt-black)]/70 [text-wrap:pretty]">
                {c.body}
              </p>
            </div>
          ))}
        </div>

        {/* Team composition */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start border-t border-[var(--2pt-black)]/10 pt-16 md:pt-20">
          <div className="md:col-span-4">
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/40 mb-5">
              Pod composition
            </p>
            <h3 className="text-[26px] md:text-[32px] font-medium tracking-[-0.025em] leading-[1.1] text-[var(--2pt-black)] [text-wrap:balance]">
              Every engagement runs on a mixed pod.
            </h3>
            <p className="mt-6 text-[14px] md:text-[15px] leading-[1.65] text-[var(--2pt-black)]/65 max-w-[340px]">
              Engineers and marketers in the same room. No handoffs, no
              translation layer. The pod sits inside the client stack for the
              length of the engagement.
            </p>
          </div>

          <ul className="md:col-span-8 divide-y divide-[var(--2pt-black)]/10 border-t border-[var(--2pt-black)]/10">
            {POD_COMPOSITION.map((p, i) => (
              <li
                key={p.role}
                className="grid grid-cols-12 gap-4 md:gap-8 py-5 md:py-6"
              >
                <span className="col-span-1 text-[10px] font-mono tabular-nums text-[var(--2pt-black)]/35 pt-1">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <span className="col-span-5 text-[15px] md:text-[17px] font-medium text-[var(--2pt-black)]">
                  {p.role}
                </span>
                <span className="col-span-6 text-[14px] md:text-[15px] text-[var(--2pt-black)]/60 leading-[1.55]">
                  {p.note}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-baseline border-t border-[var(--2pt-black)]/10 pt-10 md:pt-14">
          <p className="md:col-span-7 text-[15px] md:text-[17px] leading-[1.55] text-[var(--2pt-black)]/65 max-w-[560px]">
            Around 30 people across engineering, strategy, deployment, brand
            and client service. Growing as the client roster grows. Never
            faster.
          </p>
          <div className="md:col-span-5 flex md:justify-end">
            <Link
              href="/playbook"
              className="group inline-flex items-baseline gap-3 text-[13px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1"
            >
              Read the playbook
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
