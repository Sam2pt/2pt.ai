import { ImageResponse } from "next/og"
import { readFile } from "fs/promises"
import path from "path"
import { TONES } from "@/lib/palette"
import { SERVICES } from "@/lib/services"
import { serviceTone } from "@/lib/work-tones"

// Social card for the root URL: black with the palette glow, the
// headline, the five discipline chips and the official 2pt mark.
export const alt = "Two Point Technologies. The integrated innovation studio for the intelligent age."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const mark = await readFile(path.join(process.cwd(), "public/brand/2pt-box-white.svg"))
  const markSrc = `data:image/svg+xml;base64,${mark.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#08080A",
          backgroundImage: [
            `radial-gradient(circle at 82% 18%, ${TONES.cobaltPink.bg}cc 0%, transparent 45%)`,
            `radial-gradient(circle at 12% 92%, ${TONES.oxbloodLilac.bg} 0%, transparent 50%)`,
            `radial-gradient(circle at 60% 78%, ${TONES.tealPeach.bg}cc 0%, transparent 42%)`,
          ].join(", "),
          color: "#F4F1EC",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            fontSize: 18,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(244,241,236,0.6)",
            fontFamily: "ui-monospace, SFMono-Regular, monospace",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={64} height={64} alt="2pt" />
          <div style={{ display: "flex" }}>New York + London</div>
        </div>

        <div
          style={{
            display: "flex",
            fontWeight: 600,
            fontSize: 76,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            maxWidth: 1056,
          }}
        >
          The integrated innovation studio for the intelligent age.
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", gap: 10 }}>
            {SERVICES.map((svc) => {
              const t = serviceTone(svc.slug)
              return (
                <div
                  key={svc.slug}
                  style={{
                    display: "flex",
                    padding: "12px 16px",
                    backgroundColor: t.bg,
                    color: t.ink,
                    fontSize: 16,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontFamily: "ui-monospace, SFMono-Regular, monospace",
                  }}
                >
                  {svc.name}
                </div>
              )
            })}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(244,241,236,0.7)",
              fontFamily: "ui-monospace, SFMono-Regular, monospace",
            }}
          >
            2pt.ai
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
