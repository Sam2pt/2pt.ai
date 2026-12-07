import React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@/components/seo/analytics"
import { Grain } from "@/components/ui/grain"
import { ContactModal } from "@/components/ui/contact-modal"
import { CursorGlow } from "@/components/ui/cursor-glow"
import { SERVICES } from "@/lib/services"
import { SITE_URL, SITE_NAME, ORG_NAME } from "@/lib/site"
import "./globals.css"

// ─────────────────────────────────────────────────────────────────────────────
// Fonts — exposed as CSS variables so Tailwind utilities (font-sans, font-mono)
// resolve correctly.
// ─────────────────────────────────────────────────────────────────────────────

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

// ─────────────────────────────────────────────────────────────────────────────
// Brand constants — single source of truth for SEO / GEO surfaces.
// ─────────────────────────────────────────────────────────────────────────────

const TAGLINE = "The integrated innovation studio for the intelligent age."
const SUMMARY =
  "Two Point Technologies is the integrated innovation studio for the intelligent age. We take brands from brief to in-market: strategy, creative, media and the software underneath. Forward-deployed pods of marketers, AI engineers and data engineers sit inside the client's stack. The client owns the system."
// Kept under 158 chars so it renders whole in Google snippets and social cards.
const SHORT_SUMMARY =
  "The integrated innovation studio. A creative, marketing and AI agency in New York and London: strategy, creative, media and software, brief to in-market."

// ─────────────────────────────────────────────────────────────────────────────
// Metadata — comprehensive, market-leading. Includes title template, OG,
// robots directives, canonical, alternates, format detection.
// ─────────────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Leads with the words buyers search: creative, marketing, AI agency, New York.
    default: `${SITE_NAME} | Creative, marketing and AI agency in New York and London`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SHORT_SUMMARY,
  applicationName: SITE_NAME,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    // Positioning
    "integrated innovation studio",
    "market activation studio",
    "market activation agency",
    "marketing innovation studio",
    "marketing activation agency",
    "go-to-market studio",
    "brief-to-in-market agency",
    // AI in marketing
    "AI strategy for marketing",
    "AI implementation for marketing",
    "enterprise AI for marketing",
    "custom AI for marketing",
    "managed AI services for marketing",
    "AI operating model for marketing",
    // Delivery model
    "forward-deployed AI engineers",
    "embedded AI engineering",
    "production AI for marketing",
    "AI engineering firm",
    "embedded AI pods",
    // Disciplines
    "retail media optimisation",
    "agentic AI for marketing",
    "creative scoring AI",
    "brand compliance AI",
    "AI for retail media",
    "audience segment AI",
    // GEO / AI search adjacents
    "generative engine optimisation",
    "GEO for marketing",
    "AI search visibility",
    "Claude for marketing",
    "Claude Partner Network agency",
  ],
  authors: [{ name: ORG_NAME, url: SITE_URL }],
  creator: ORG_NAME,
  publisher: ORG_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Canonicals are set per page. A canonical here would be inherited by any
  // page that forgot its own and point it at the homepage.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME}. ${TAGLINE}`,
    description: SHORT_SUMMARY,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${ORG_NAME}. ${TAGLINE}`,
        type: "image/png",
      },
    ],
  },
  // Twitter card omitted intentionally — 2pt doesn't run a Twitter/X account.
  // Twitter/X falls back to the Open Graph tags above when it renders a share.
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Search Console and Bing Webmaster Tools ownership. Bing also feeds ChatGPT search.
  verification: {
    // Search Console, URL-prefix property https://www.2pt.ai/. Public by design.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "8xywW89prKdSlcAP_01m-sqtbTu1-VnlWv4CapYmjGo",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      // SVG first — browsers that support it use it at every size, crisp.
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-light-32x32.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: dark)" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    other: [
      // Safari pinned-tab mono glyph
      { rel: "mask-icon", url: "/icon.svg", color: "#0A0A0A" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
  },
  category: "Technology",
  classification: "Integrated innovation studio for marketing",
  other: {
    // Hint to AI search engines that an llms.txt exists for richer ingestion.
    "llms-txt": `${SITE_URL}/llms.txt`,
    // Windows tile
    "msapplication-TileColor": "#0A0A0A",
    "msapplication-config": "/site.webmanifest",
    // Explicit color-scheme signal for chrome adaptations
    "color-scheme": "dark light",
  },
}

export const viewport: Viewport = {
  // Lock browser chrome to the 2pt palette: white on light OSes, brand
  // black on dark OSes. Matches the actual page canvas on each surface
  // so the OS chrome doesn't fight the design.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "light dark",
}

// ─────────────────────────────────────────────────────────────────────────────
// Structured data — multi-schema JSON-LD combined into a single @graph.
//
// 1. Organization        — who we are, addresses, knowsAbout, services catalog.
// 2. ProfessionalService — purchasable service + areaServed (US / UK / EU).
// 3. WebSite             — site identity for AI search engines.
// 4. Person              — Sam Gormley standalone entity (founder/CEO).
// 5. ProfessionalService — New York office (LocalBusiness shape).
// 6. ProfessionalService — London office (LocalBusiness shape).
// 7. HowTo               — Discover, Define, Design, Deploy.
// 8. Article             — homepage explainer on the studio.
// 9. FAQPage             — entire FAQ corpus from lib/faq.ts.
// 10. DefinedTermSet     — entire glossary from lib/glossary.ts.
//
// Coverage is deliberately wide so the page is citable across SEO rich
// results, FAQ rich results, knowledge-panel entity surfaces, AI search
// (Claude / ChatGPT / Perplexity / Gemini), and "what is X" GEO queries.
// ─────────────────────────────────────────────────────────────────────────────

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}#organization`,
  name: ORG_NAME,
  alternateName: ["2PT", "Two Point Tech", "TwoPoint Technologies"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description: SUMMARY,
  slogan: TAGLINE,
  foundingDate: "2017",
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}#founder`,
    name: "Sam Gormley",
    jobTitle: "Founder & CEO",
    affiliation: { "@type": "Organization", name: ORG_NAME },
  },
  numberOfEmployees: { "@type": "QuantitativeValue", value: 30 },
  // New York is the headquarters, listed first; London is the second studio.
  address: [
    {
      "@type": "PostalAddress",
      name: "Headquarters",
      streetAddress: "447 Broadway, 2nd Floor",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10013",
      addressCountry: "US",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "4th Floor, Silverstream House, 45 Fitzroy Street",
      addressLocality: "London",
      postalCode: "W1T 6EB",
      addressCountry: "GB",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "info@twopointtechnologies.com",
    availableLanguage: ["English"],
    areaServed: ["US", "GB", "EU"],
  },
  sameAs: [
    "https://www.linkedin.com/company/two-point-technologies",
    "https://www.anthropic.com/partners",
  ],
  knowsAbout: [
    "Market activation",
    "Go-to-market strategy",
    "Product launch",
    "Brand strategy",
    "Creative production at scale",
    "Retail media",
    "Paid media and performance marketing",
    "Generative engine optimisation",
    "Brand voice and compliance",
    "Customer intelligence",
    "Marketing technology and integration",
    "Agentic systems for marketing",
    "Measurement and incrementality",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Disciplines",
    itemListElement: SERVICES.map((svc) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: svc.name,
        description: svc.lead,
        url: `${SITE_URL}/services/${svc.slug}`,
      },
    })),
  },
}

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}#service`,
  name: `${ORG_NAME} · Integrated innovation studio`,
  provider: { "@id": `${SITE_URL}#organization` },
  serviceType: "Market activation: strategy, creative, media and performance, customer intelligence and technology",
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Place", name: "European Union" },
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "CMOs, heads of DTC, heads of retail and eCommerce leaders at consumer brands and brand portfolios",
  },
  url: SITE_URL,
  description: SUMMARY,
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: [ORG_NAME],
  description: SHORT_SUMMARY,
  publisher: { "@id": `${SITE_URL}#organization` },
  inLanguage: "en-US",
}

// LocalBusiness × 2 — discoverable for "AI agency New York" / "AI agency London".
const nyOfficeSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}#office-ny`,
  name: `${ORG_NAME}, New York (headquarters)`,
  parentOrganization: { "@id": `${SITE_URL}#organization` },
  url: `${SITE_URL}#offices`,
  image: `${SITE_URL}/opengraph-image`,
  priceRange: "$$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "447 Broadway, 2nd Floor",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10013",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.7211,
    longitude: -74.0009,
  },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
}

const londonOfficeSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}#office-london`,
  name: `${ORG_NAME}, London`,
  parentOrganization: { "@id": `${SITE_URL}#organization` },
  url: `${SITE_URL}#offices`,
  image: `${SITE_URL}/opengraph-image`,
  priceRange: "$$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4th Floor, Silverstream House, 45 Fitzroy Street",
    addressLocality: "London",
    postalCode: "W1T 6EB",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 51.5223,
    longitude: -0.1399,
  },
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Place", name: "European Union" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
}

// Person — standalone Sam Gormley node for entity disambiguation.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}#sam-gormley`,
  name: "Sam Gormley",
  givenName: "Sam",
  familyName: "Gormley",
  jobTitle: "Founder & CEO",
  worksFor: { "@id": `${SITE_URL}#organization` },
  affiliation: { "@id": `${SITE_URL}#organization` },
  url: SITE_URL,
  sameAs: ["https://www.linkedin.com/in/samgormley"],
  knowsAbout: [
    "Market activation",
    "Go-to-market strategy",
    "Retail media",
    "Creative systems",
    "Marketing technology",
    "Agentic systems for marketing",
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// Root layout
// ─────────────────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="alternate" type="application/llms.txt" href="/llms.txt" />
        {/* Structured data — combined into a single @graph for cleaner indexing */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                // Site-wide entities only. Page-specific schema (FAQ, glossary,
                // method, products, cases) lives on the page that shows it.
                organizationSchema,
                professionalServiceSchema,
                websiteSchema,
                personSchema,
                nyOfficeSchema,
                londonOfficeSchema,
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--2pt-offwhite)] text-[var(--2pt-black)]">
        <Grain />
        <CursorGlow />
        {children}
        <ContactModal />
        <Analytics />
      </body>
    </html>
  )
}
