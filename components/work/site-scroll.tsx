import type { CaseStudy } from "@/lib/cases"
import type { Tone } from "@/lib/palette"
import { SiteScrollFrame } from "@/components/work/site-scroll-frame"

type Props = {
  site: NonNullable<CaseStudy["siteScroll"]>
  tone: Tone
  client: string
}

/**
 * A recorded pass through the client's live site. Two tall full-page
 * captures play in a browser frame: the homepage scrolls, then fades
 * to the second page, which scrolls in turn. Pure CSS (globals.css,
 * .site-scroll-*), hover to pause, static under reduced motion.
 */
// The stage is near-black, so a dark case colour (Yamaha's black) hands
// over to its ink for the swatch and progress line.
function accentOnDark(tone: Tone) {
  const n = parseInt(tone.bg.slice(1), 16)
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)
  return lum < 40 ? tone.ink : tone.bg
}

export function SiteScroll({ site, tone, client }: Props) {
  const [a, b] = site.pages
  const accent = accentOnDark(tone)

  return (
    <section aria-label={`${client} live site`} className="bg-[#0A0A0C] text-white">
      <div className="max-w-[1200px] min-[1920px]:max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16 items-end mb-10 md:mb-14">
          <div className="md:col-span-7">
            <p className="flex items-center gap-2 mb-6 text-[10px] font-mono tracking-[0.3em] uppercase text-white/50">
              <span aria-hidden className="w-2 h-2" style={{ backgroundColor: accent }} />
              Live site
            </p>
            <h2 className="text-[32px] md:text-[48px] min-[1920px]:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] [text-wrap:balance]">
              {site.title}
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="text-[15px] md:text-[17px] leading-[1.6] text-white/60 max-w-[420px] [text-wrap:pretty]">
              {site.caption}
            </p>
            <a
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[13px] text-white/80 hover:text-white border-b border-white/25 hover:border-white pb-1 transition-colors duration-300"
            >
              Visit the site
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <SiteScrollFrame>
          {/* Browser frame */}
          <div className="relative bg-[#161619] border border-white/10 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
            <div className="relative flex items-center gap-4 h-9 md:h-11 px-3 md:px-4 border-b border-white/[0.08]">
              <div aria-hidden className="flex gap-1.5">
                <span className="w-2 h-2 bg-white/20" />
                <span className="w-2 h-2 bg-white/20" />
                <span className="w-2 h-2 bg-white/20" />
              </div>
              <div className="flex-1 flex justify-center min-w-0">
                <div className="relative w-full max-w-[420px] h-6 md:h-7 bg-white/[0.06] text-[9px] sm:text-[10px] md:text-[11px] font-mono text-white/55">
                  <span className="site-scroll-url-a absolute inset-0 flex items-center justify-center px-3">
                    <span className="block min-w-0 truncate">
                      {site.host}
                      <span className="text-white/30">{a.path === "/" ? "" : a.path}</span>
                    </span>
                  </span>
                  <span aria-hidden className="site-scroll-url-b absolute inset-0 flex items-center justify-center px-3">
                    <span className="block min-w-0 truncate">
                      {site.host}
                      <span className="text-white/30">{b.path}</span>
                    </span>
                  </span>
                </div>
              </div>
              <span aria-hidden className="w-[42px] hidden sm:block" />
              {/* Loop progress in the case's colour */}
              <span
                aria-hidden
                className="site-scroll-progress motion-reduce:hidden absolute left-0 right-0 -bottom-px h-px origin-left"
                style={{ backgroundColor: accent }}
              />
            </div>

            <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={b.src}
                alt={b.alt}
                loading="lazy"
                decoding="async"
                className="site-scroll-b absolute inset-0 w-full h-full object-cover object-top"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a.src}
                alt={a.alt}
                loading="lazy"
                decoding="async"
                className="site-scroll-a absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <figcaption className="mt-4 flex items-center justify-between text-[10px] font-mono tracking-[0.25em] uppercase text-white/35">
            <span>
              <span className="hidden sm:inline">{client} · </span>
              {site.host}
            </span>
            <span className="hidden md:inline">Hover to pause</span>
          </figcaption>
        </SiteScrollFrame>
      </div>
    </section>
  )
}
