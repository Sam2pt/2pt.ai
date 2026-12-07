import { SITE_URL } from "@/lib/site"

/** Schema for things the homepage shows: the method and the product suite. */

// HowTo — the four-phase method, as shown in the homepage method section.
export const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${SITE_URL}#how-we-work`,
  name: "How to take a product or brand from brief to in-market",
  description:
    "The four-phase method Two Point Technologies uses for every engagement: Discover, Define, Design, Deploy. The client owns everything built.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Discover",
      text: "Weeks 1 to 2. Audit the function, the stack and the market until the real picture is clear. Outputs: function and stack audit, audience and competitor view, operating-model diagnosis.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Define",
      text: "Weeks 2 to 4. Write the brief, the measurement model and a build plan the CFO can read. Outputs: strategy and brief, measurement framework, prioritised build plan.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Design",
      text: "Weeks 4 to 10. Creative, media and software built together by one mixed team inside the client's stack. Outputs: creative and content, media plan and bidding systems, custom tooling and agents.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Deploy",
      text: "Week 10 onward. Ship it live, run it alongside the client team, then hand it over with training, documentation and IP transfer.",
    },
  ],
}

// Product suite — three SoftwareApplication entities. Each gets its own
// citable @id so AI search engines can return them as named products when
// asked things like "what is Chedder" or "what tools exist for GEO".
function productSchema({
  id,
  name,
  category,
  description,
  alternateNames,
  productUrl,
}: {
  id: string
  name: string
  category: string
  description: string
  alternateNames?: string[]
  productUrl?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}#${id}`,
    name,
    alternateName: alternateNames,
    applicationCategory: category,
    operatingSystem: "Cross-platform",
    url: productUrl ?? `${SITE_URL}/#products`,
    sameAs: productUrl ? [productUrl] : undefined,
    image: `${SITE_URL}/opengraph-image`,
    description,
    brand: { "@id": `${SITE_URL}#organization` },
    manufacturer: { "@id": `${SITE_URL}#organization` },
    provider: { "@id": `${SITE_URL}#organization` },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        description: "Deployed inside engagement; price scoped per client",
      },
    },
  }
}

export const chedderSchema = productSchema({
  id: "chedder",
  name: "Chedder",
  category: "MarketingApplication",
  productUrl: "https://chedder.2pt.ai",
  description:
    "Chedder is Two Point Technologies' complete GEO audit for DTC brands, live at chedder.2pt.ai. It runs the exact questions shoppers ask ChatGPT, Perplexity and Google for a category, then shows whether the brand shows up in the AI answer, where AI sends shoppers instead, and the specific schema and content fixes to close each gap.",
  alternateNames: [
    "GEO audit",
    "AEO audit",
    "Generative engine audit",
    "AI search audit",
    "LLM citation audit",
    "DTC GEO audit",
  ],
})

export const lumenSchema = productSchema({
  id: "lumen",
  name: "Lumen",
  category: "BusinessApplication",
  productUrl: "https://lumen.2pt.ai",
  description:
    "Lumen is Two Point Technologies' productised customer intelligence platform, live at lumen.2pt.ai. It scores every customer cohort on growth, share and trend in real time, so hot segments earn more spend and cooling segments get diagnosed before they break.",
  alternateNames: [
    "Customer intelligence platform",
    "Audience segment AI",
    "Cohort scoring platform",
  ],
})

export const conduitSchema = productSchema({
  id: "conduit",
  name: "Conduit",
  category: "BusinessApplication",
  description:
    "Conduit is Two Point Technologies' productised marketing-ops plumbing. It links Slack, Monday, CRM, retail-media platforms and creative pipelines into one curated, opinionated workflow stack. Pre-wired and plug-and-play.",
  alternateNames: [
    "Marketing-ops plumbing",
    "Cross-stack alerts",
    "Slack Monday integration",
  ],
})

