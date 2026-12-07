// Two-tone pairings first used on the Insights tiles. Every pair passes
// WCAG AA for text in `ink` on `bg`. Use one pair per block, never mix
// inks across pairs, and keep the brand green for primary accents.

export type Tone = { bg: string; ink: string }

export const TONES = {
  aubergineLime: { bg: "#2B0F3A", ink: "#C6FF3D" },
  pinkTomato: { bg: "#FFD9DE", ink: "#B02314" },
  forestMint: { bg: "#0E3B2C", ink: "#9BF2C9" },
  butterCobalt: { bg: "#FFF0A0", ink: "#1F3FD1" },
  navyOrange: { bg: "#0B1A3D", ink: "#FF8A3D" },
  chartreusePlum: { bg: "#D7F25C", ink: "#3D0B4F" },
  oxbloodLilac: { bg: "#4A0E17", ink: "#D9B8FF" },
  skyBrick: { bg: "#BFE3FF", ink: "#9E1B12" },
  blackFlame: { bg: "#111111", ink: "#FF5A36" },
  tealPeach: { bg: "#0F5454", ink: "#FFC9A8" },
  cobaltPink: { bg: "#2433E0", ink: "#FFD1E8" },
  pinkForest: { bg: "#FF9ACB", ink: "#0B3D20" },
  // Pedigree orange with cocoa ink (6.9:1).
  orangeCocoa: { bg: "#F7941D", ink: "#3A1A00" },
  // THIS sky blue with chocolate ink, from this.co.
  skyChocolate: { bg: "#BFE3FF", ink: "#2B1810" },
  // Yamaha black with purple ink (6.5:1).
  blackViolet: { bg: "#0B0812", ink: "#A47CFF" },
  // Kyndryl warm red with near-black ink (5.8:1).
  kyndrylRed: { bg: "#FF462D", ink: "#1C0904" },
  // Accenture purple with white ink (5.3:1).
  accentureViolet: { bg: "#A100FF", ink: "#FFFFFF" },
  // Fielden: peat-dark with whisky amber ink.
  whiskyNight: { bg: "#24150A", ink: "#E2A64B" },
  // proSapient midnight with cyan ink.
  midnightCyan: { bg: "#071C2C", ink: "#59E1FF" },
  // Motive report grey with gold ink.
  paperGold: { bg: "#ECE9E2", ink: "#7A5A00" },
  // Motive Labs report gold on deep navy.
  navyGold: { bg: "#101828", ink: "#E8C547" },
  // Shandy Shack mint with coral-brick ink.
  mintCoral: { bg: "#9FD3C7", ink: "#7A2318" },
  // ComplyAdvantage yellow with carbon ink.
  goldCarbon: { bg: "#F5D33D", ink: "#16130A" },
  // Moments of Space blush with plum ink.
  blushPlum: { bg: "#F4DCD6", ink: "#4E2346" },
  // Extra blue with white ink.
  extraBlue: { bg: "#0A5BD3", ink: "#FFFFFF" },
  // Clifford Chance lilac with violet ink.
  lilacViolet: { bg: "#EEE9FF", ink: "#3A1BD6" },
  // Cesar x Tripadvisor green with deep green ink.
  tripGreen: { bg: "#34E0A1", ink: "#00321F" },
} satisfies Record<string, Tone>

export type ToneName = keyof typeof TONES
