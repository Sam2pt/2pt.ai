import Link from "next/link"

// All copy below is lifted from app/playbook/page.tsx.
const CONTENTS = [
  "What we do",
  "How we work",
  "The Critical Four",
  "What is different",
  "How we see it",
  "Made usable",
  "Where marketing teams lose",
  "What the client needs to bring",
  "Stack",
  "Commercial",
  "Contact",
]

const STATS = [
  { label: "Sections", value: "11" },
  { label: "Positions", value: "9" },
  { label: "Templates", value: "4" },
  { label: "Read", value: "~7 min" },
]

// Each sheet rests at one transform and fans to another on hover.
const sheet =
  "absolute transition-transform duration-700 ease-out [transform:var(--rest)] group-hover:[transform:var(--fan)] motion-reduce:transition-none motion-reduce:group-hover:[transform:var(--rest)]"

function PlaybookSpread() {
  return (
    <div
      aria-hidden
      className="relative h-full min-h-[300px] md:min-h-[460px] overflow-hidden bg-[#EFEEEA] [container-type:inline-size]"
      style={{
        backgroundImage: "radial-gradient(rgba(10,10,10,0.09) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 aspect-[5/4]">
      {/* Template page, ruled to be filled in. */}
      <div
        className={`${sheet} left-[6%] top-[16%] w-[46%] aspect-[3/4] bg-white shadow-[0_18px_40px_-28px_rgba(10,10,10,0.45)]`}
        style={{ ["--rest" as string]: "rotate(-7deg)", ["--fan" as string]: "rotate(-11deg) translate(-4%, 2%)" }}
      >
        <div className="h-full flex flex-col p-[9%]">
          <p className="font-mono uppercase tracking-[0.2em] text-[var(--2pt-black)]/45" style={{ fontSize: "1.25cqw" }}>
            06 · Made usable
          </p>
          <p className="mt-[6%] max-w-[46%] font-semibold tracking-[-0.02em] leading-[1.05] text-[var(--2pt-black)]" style={{ fontSize: "2.2cqw" }}>
            Concept vs execution test
          </p>
          <div className="mt-[10%] space-y-[7%]">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-[6%] w-[46%]">
                <span className="w-[14%] aspect-square border border-[var(--2pt-black)]/30" />
                <span className="flex-1 h-px bg-[var(--2pt-black)]/15" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contents page. */}
      <div
        className={`${sheet} left-[27%] top-[7%] w-[46%] aspect-[3/4] bg-white shadow-[0_22px_44px_-28px_rgba(10,10,10,0.5)]`}
        style={{ ["--rest" as string]: "rotate(2.5deg)", ["--fan" as string]: "rotate(1deg) translate(0, -3%)" }}
      >
        <div className="h-full flex flex-col p-[9%]">
          <p className="font-mono uppercase tracking-[0.2em] text-[var(--2pt-black)]/45" style={{ fontSize: "1.25cqw" }}>
            Contents
          </p>
          <ol className="mt-[8%] space-y-[3.2%]">
            {CONTENTS.map((t, i) => (
              <li
                key={t}
                className="flex gap-[6%] border-b border-[var(--2pt-black)]/[0.08] pb-[2.4%] text-[var(--2pt-black)]/75"
                style={{ fontSize: "1.45cqw" }}
              >
                <span className="font-mono tabular-nums text-[var(--2pt-black)]/35">{String(i + 1).padStart(2, "0")}</span>
                <span className="truncate">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* A position from section 05, the front sheet. */}
      <div
        className={`${sheet} left-[44%] top-[30%] w-[50%] aspect-[3/4] bg-[#0B0B0C] text-white shadow-[0_30px_60px_-30px_rgba(10,10,10,0.7)]`}
        style={{ ["--rest" as string]: "rotate(-3deg)", ["--fan" as string]: "rotate(-1deg) translate(5%, -4%)" }}
      >
        {/* Ruby tab: the one colour moment. */}
        <span className="absolute -top-[5%] right-[12%] w-[13%] h-[9%] bg-[var(--2pt-accent)]" />
        <div className="relative h-full flex flex-col p-[9%]">
          <div className="flex items-center justify-between">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/2pt-box-white.svg" alt="" className="w-[11%] aspect-square" />
            <span className="font-mono uppercase tracking-[0.2em] text-white/50" style={{ fontSize: "1.25cqw" }}>
              Vol I · The 2pt Playbook
            </span>
          </div>
          <p className="mt-[14%] font-semibold tracking-[-0.03em] leading-[1.02]" style={{ fontSize: "4.6cqw" }}>
            The world&rsquo;s changed.
            <span className="block text-white/55">Has your marketing?</span>
          </p>
          <div className="mt-auto h-px bg-white/15" />
          <p className="mt-[5%] font-mono uppercase tracking-[0.2em] text-white/45" style={{ fontSize: "1.2cqw" }}>
            How we take brands from brief to in-market
          </p>
        </div>
      </div>
      </div>
    </div>
  )
}

export function PlaybookFeature() {
  return (
    <Link
      href="/playbook"
      aria-label="Read the 2pt Playbook"
      className="group block mb-14 md:mb-20 bg-white border border-[var(--2pt-black)]/10 hover:border-[var(--2pt-black)]/25 transition-colors duration-500"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        <PlaybookSpread />

        <div className="flex flex-col justify-center px-6 py-10 md:px-10 md:py-14 lg:px-16 lg:py-16">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-[var(--2pt-accent)]" />
            The Playbook · Vol I
          </p>
          <h3
            className="mt-5 font-semibold tracking-[-0.03em] leading-[1.02] text-[var(--2pt-black)] [text-wrap:balance] max-w-[560px]"
            style={{ fontSize: "clamp(28px, 3.2vw, 52px)" }}
          >
            How we take brands from brief to in-market.
          </h3>
          <p className="mt-5 text-[15px] md:text-[16px] leading-[1.6] text-[var(--2pt-black)]/70 max-w-[520px] [text-wrap:pretty]">
            The long version of the arguments on this page. The method we run on
            every engagement, nine positions with the evidence behind them, and
            four templates a team can use the day it reads them.
          </p>

          <dl className="mt-8 grid grid-cols-2 xl:grid-cols-4 gap-px max-w-[520px] bg-[var(--2pt-black)]/10 border border-[var(--2pt-black)]/10">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white px-4 py-3">
                <dt className="text-[9px] md:text-[10px] font-mono tracking-[0.18em] uppercase text-[var(--2pt-black)]/45 whitespace-nowrap">
                  {s.label}
                </dt>
                <dd className="mt-1 text-[17px] md:text-[20px] font-medium tracking-[-0.02em] tabular-nums text-[var(--2pt-black)] whitespace-nowrap">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <span className="mt-8 self-start inline-flex items-center gap-3 h-12 px-6 bg-[var(--2pt-black)] text-white group-hover:bg-[var(--2pt-accent)] transition-colors duration-500">
            <span className="text-[13px] tracking-[-0.005em]">Read the Playbook</span>
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  )
}
