import { TONES, type Tone, type ToneName } from "@/lib/palette"

// One two-tone pair per case and per discipline. Neighbours on the /work
// grid alternate dark and light so the wall reads like the Insights tiles.
const CASE_TONE_NAMES: Record<string, ToneName> = {
  yamaha: "navyOrange",
  "harken-sweets": "pinkTomato",
  "barker-beds": "forestMint",
  dreamies: "aubergineLime",
  pedigree: "butterCobalt",
  "declaration-partners": "cobaltPink",
  yazoo: "chartreusePlum",
  "fortnum-mason": "tealPeach",
  ncr: "blackFlame",
}

const SERVICE_TONE_NAMES: Record<string, ToneName> = {
  strategy: "forestMint",
  creative: "pinkTomato",
  media: "navyOrange",
  brand: "butterCobalt",
  "customer-intelligence": "aubergineLime",
  technology: "cobaltPink",
}

export function caseTone(slug: string): Tone {
  return TONES[CASE_TONE_NAMES[slug] ?? "blackFlame"]
}

export function serviceTone(slug: string): Tone {
  return TONES[SERVICE_TONE_NAMES[slug] ?? "forestMint"]
}
