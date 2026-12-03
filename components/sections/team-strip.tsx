import Image from "next/image"
import Link from "next/link"

/**
 * TeamStrip — short homepage moment showing the people behind the work.
 *
 * CMOs scanning agency sites look for "who will I actually be working
 * with." The /studio page has full team context; this strip is the
 * three-portrait tease on the homepage so first-impression credibility
 * includes humans, not just client logos and metrics.
 *
 * Deliberately short: eyebrow + line + three portraits + link out.
 * Sits between the method and contact sections on the home page.
 */

const TEAM = [
  {
    name: "Sam Gormley",
    role: "Founder & CEO",
    image: "/images/team/sam.jpg",
  },
  {
    name: "Aryana Noorbakhsh",
    role: "Strategy Lead",
    image: "/images/team/aryana.jpg",
  },
  {
    name: "Tyler Wider",
    role: "Digital & Brand",
    image: "/images/team/tyler.jpg",
  },
]

export function TeamStrip() {
  return (
    <section
      id="team"
      aria-label="The team"
      className="relative bg-[var(--2pt-offwhite)] text-[var(--2pt-black)] py-24 md:py-32 px-6 md:px-12"
    >
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 mb-5 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]" />
              The team
            </p>
            <h2
              className="font-semibold tracking-[-0.03em] leading-[0.95] text-[var(--2pt-black)] [text-wrap:balance] max-w-[1100px]"
              style={{ fontSize: "clamp(36px, 5vw, 76px)" }}
            >
              The people who&rsquo;ll actually build it.
            </h2>
            <p className="mt-6 text-[15px] md:text-[17px] leading-[1.5] text-[var(--2pt-black)]/70 max-w-[640px]">
              Senior at every level. Writers, strategists, engineers in the
              same room. The pod that sits inside your stack is the pod you
              meet on day one.
            </p>
          </div>
          <Link
            href="/studio"
            className="group inline-flex items-baseline gap-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/70 hover:text-[var(--2pt-black)] transition-colors duration-500 border-b border-[var(--2pt-black)]/20 hover:border-[var(--2pt-black)] pb-1 whitespace-nowrap self-start md:self-auto"
          >
            Meet the studio
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {TEAM.map((p) => (
            <article key={p.name} className="group">
              <div
                className="relative w-full overflow-hidden mb-5"
                style={{ aspectRatio: "4/5" }}
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-[20px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--2pt-black)]">
                  {p.name}
                </h3>
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[var(--2pt-black)]/45">
                  {p.role}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-[14px] md:text-[15px] text-[var(--2pt-black)]/55 max-w-[640px]">
          The rest of the team: AI engineers, strategists, creatives,
          deployment leads, data engineers. All senior. All shipping.
        </p>
      </div>
    </section>
  )
}
