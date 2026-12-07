"use client"

import Script from "next/script"
import { useEffect } from "react"

/**
 * Google Analytics 4. The measurement ID is public (it ships in every page),
 * so it lives here; NEXT_PUBLIC_GA_ID can override it.
 *
 * Consent Mode v2: analytics storage is denied by default for UK and EEA
 * visitors (GA sends cookieless pings there) and granted elsewhere. Page views
 * on client-side navigation come from GA4 enhanced measurement ("page changes
 * based on browser history events"), so they need no code here. Outbound
 * clicks, scrolls and file downloads are also enhanced-measurement defaults.
 *
 * Custom events: see lib/analytics.ts.
 */

// GA4 property "2pt.ai" (account Two Point Technologies). Env var overrides it.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-R0KGMZYY56"

// UK + EEA + Switzerland, where analytics cookies need consent.
const CONSENT_REGIONS = [
  "GB", "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI",
  "NO", "CH",
]

export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return
    // mailto clicks are the other way leads arrive, so count them as contact intent.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href^='mailto:']")
      if (a) window.gtag?.("event", "contact_email_click", { link_url: a.getAttribute("href") })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  if (!GA_ID) return null
  return (
    <>
      <Script id="ga-consent" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)}});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  )
}
