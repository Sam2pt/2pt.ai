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
  this: "skyChocolate",
  kyndryl: "kyndrylRed",
  accenture: "accentureViolet",
  fielden: "whiskyNight",
  prosapient: "midnightCyan",
  "motive-partners": "paperGold",
  "shandy-shack": "mintCoral",
  complyadvantage: "goldCarbon",
  "moments-of-space": "blushPlum",
  "extra-refreshers": "extraBlue",
  "clifford-chance": "lilacViolet",
  "cesar-tripadvisor": "tripGreen",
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

// Cases that show photography in full colour instead of the duotone.
const FULL_COLOUR_CASES = new Set<string>()

export function caseUsesDuotone(slug: string): boolean {
  return !FULL_COLOUR_CASES.has(slug)
}

// Cases whose images are screens, documents or UI rather than photography.
// They sit full colour on a hard-edged sheet instead of the duotone arch,
// which only flatters photos.
const GRAPHIC_CASES = new Set<string>([
  "accenture",
  "motive-partners",
  "kyndryl",
  "declaration-partners",
  "ncr",
  "complyadvantage",
  "extra-refreshers",
  "clifford-chance",
])

export function caseIsGraphic(slug: string): boolean {
  return GRAPHIC_CASES.has(slug)
}
