/**
 * Custom GA4 events. No-ops when GA isn't loaded (no NEXT_PUBLIC_GA_ID, or
 * blocked), so call sites never need to check.
 *
 * Events:
 *  contact_open         the contact modal opened (param: source)
 *  generate_lead        the contact form sent (GA4 recommended event; mark as a key event)
 *  contact_error        the contact form failed
 *  contact_email_click  a mailto link was clicked (components/seo/analytics.tsx)
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export function track(event: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return
  window.gtag?.("event", event, params)
}
