import Link from "next/link"

// Section titles peeking from the cover, taken from app/playbook/page.tsx.
const CONTENTS = [
  { n: "01", t: "What we do" },
  { n: "03", t: "The Critical Four" },
  { n: "05", t: "How we see it" },
  { n: "06", t: "Made usable" },
  { n: "07", t: "Where marketing teams lose" },
]

function PlaybookObject() {
  return (
    <div className="relative mx-auto w-[86%] max-w-[320px] [perspective:1400px]">
      {/* Page block behind the cover. Fans out on hover. */}
      {[3, 2, 1].map((i) => (
        <div
          key={i}
          aria-hidden
          className="absolute inset-0 bg-white border border-[var(--2pt-black)]/12 transition-transform duration-700 ease-out [transform:translate(var(--o),calc(var(--o)*0.7))] group-hover:[transform:translate(calc(var(--o)*1.9),calc(var(--o)*1.1))] motion-reduce:transition-none motion-reduce:group-hover:[transform:translate(var(--o),calc(var(--o)*0.7))]"
          style={{ ["--o" as string]: `${i * 7}px` }}
        >
          <div className="absolute inset-y-6 right-3 w-px bg-[var(--2pt-black)]/[0.06]" />
        </div>
      ))}

      {/* Cover */}
      <div
        className="relative aspect-[3/4] [container-type:inline-size] bg-[#0B0B0C] text-white overflow-hidden origin-left transition-transform duration-700 ease-out [transform:rotateY(-14deg)_rotateX(4deg)] group-hover:[transform:rotateY(-6deg)_rotateX(2deg)_translateY(-6px)] motion-reduce:transition-none motion-reduce:group-hover:[transform:rotateY(-14deg)_rotateX(4deg)]"
        style={{ boxShadow: "18px 24px 40px -24px rgba(10,10,10,0.55)" }}
      >
        {/* Spine */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-[7%]"
          style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.10), rgba(255,255,255,0) 70%), #050506" }}
        />
        {/* Ruled grid */}
        <div aria-hidden className="absolute inset-0 pl-[11%] pr-[8%]">
          {[18, 46, 72].map((top) => (
            <div key={top} className="absolute left-[11%] right-[8%] h-px bg-white/[0.12]" style={{ top: `${top}%` }} />
          ))}
          <div className="absolute top-0 bottom-0 left-[54%] w-px bg-white/[0.06]" />
        </div>

        <div className="relative h-full flex flex-col pl-[13%] pr-[9%] pt-[9%] pb-[8%]">
          <div className="flex items-center justify-between">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/2pt-box-white.svg" alt="" className="w-[11%] min-w-[22px] aspect-square" />
            <span className="font-mono tracking-[0.3em] uppercase text-white/55" style={{ fontSize: "3.2cqw" }}>Vol I</span>
          </div>

          <div className="mt-[16%]">
            <div className="flex items-center gap-2 font-mono tracking-[0.3em] uppercase text-white/50" style={{ fontSize: "2.9cqw" }}>
              <span className="w-1.5 h-1.5 bg-[var(--2pt-accent-soft)]" />
              Brief to in-market
            </div>
            <p
              className="mt-3 font-semibold tracking-[-0.03em] leading-[0.95] [text-wrap:balance]"
              style={{ fontSize: "13cqw" }}
            >
              The 2pt Playbook
            </p>
          </div>

          <ol className="mt-auto space-y-[1.6cqw] font-mono tracking-[0.12em] uppercase text-white/55" style={{ fontSize: "3cqw" }}>
            {CONTENTS.map((c) => (
              <li key={c.n} className="flex gap-3">
                <span className="tabular-nums text-white/35">{c.n}</span>
                <span className="truncate">{c.t}</span>
              </li>
            ))}
          </ol>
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
      <div className="grid grid-cols-1 md:grid-cols-12 items-center">
        <div className="md:col-span-6 lg:col-span-5 bg-[var(--2pt-black)]/[0.035] px-8 md:px-10 pt-14 pb-16 md:py-20 overflow-hidden">
          <PlaybookObject />
        </div>

        <div className="md:col-span-6 lg:col-span-7 px-6 md:px-12 lg:px-16 py-12 md:py-16">
          <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--2pt-black)]/55 flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-[var(--2pt-accent)]" />
            The Playbook · Vol I
          </p>
          <h3
            className="mt-6 font-semibold tracking-[-0.03em] leading-[1.0] text-[var(--2pt-black)] [text-wrap:balance] max-w-[640px]"
            style={{ fontSize: "clamp(30px, 3.6vw, 56px)" }}
          >
            How we take brands from brief to in-market.
          </h3>
          <p className="mt-6 text-[15px] md:text-[17px] leading-[1.6] text-[var(--2pt-black)]/70 max-w-[560px] [text-wrap:pretty]">
            The long version of the arguments on this page. The method we run on
            every engagement, nine positions with the evidence behind them, and
            four templates a team can use the day it reads them.
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--2pt-black)]/50">
            <div className="flex gap-2"><dt className="sr-only">Sections</dt><dd>11 sections</dd></div>
            <div className="flex gap-2"><dt className="sr-only">Positions</dt><dd>9 positions</dd></div>
            <div className="flex gap-2"><dt className="sr-only">Templates</dt><dd>4 templates</dd></div>
            <div className="flex gap-2"><dt className="sr-only">Read time</dt><dd>~7 min read</dd></div>
          </dl>

          <span className="mt-10 inline-flex items-center gap-3 h-12 px-6 bg-[var(--2pt-black)] text-white group-hover:bg-[var(--2pt-accent)] transition-colors duration-500">
            <span className="text-[13px] tracking-[-0.005em]">Read the Playbook</span>
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
