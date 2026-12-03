import { TONES, type Tone, type ToneName } from "@/lib/palette"

// One two-tone pair per case and per discipline. Neighbours on the /work
// grid alternate dark and light so the wall reads like the Insights tiles.
const CASE_TONE_NAMES: Record<string, ToneName> = {
  yamaha: "blackViolet",
  "harken-sweets": "pinkTomato",
  "barker-beds": "forestMint",
  dreamies: "aubergineLime",
  pedigree: "orangeCocoa",
  "declaration-partners": "cobaltPink",
  yazoo: "chartreusePlum",
  "fortnum-mason": "tealPeach",
  ncr: "blackFlame",
  this: "skyBrick",
}

const SERVICE_TONE_NAMES: Record<string, ToneName> = {
  strategy: "forestMint",
  creative: "pinkTomato",
  media: "navyOrange",
  "customer-intelligence": "butterCobalt",
  technology: "cobaltPink",
}

export function caseTone(slug: string): Tone {
  return TONES[CASE_TONE_NAMES[slug] ?? "blackFlame"]
}

export function serviceTone(slug: string): Tone {
  return TONES[SERVICE_TONE_NAMES[slug] ?? "forestMint"]
}

// Food reads badly in duotone, so these cases show photography in full colour.
const FULL_COLOUR_CASES = new Set(["this"])

export function caseUsesDuotone(slug: string): boolean {
  return !FULL_COLOUR_CASES.has(slug)
}
