"use client"

import { useEffect, useState } from "react"

/**
 * ClientOnlyClock — displays the current time in a given timezone.
 * Renders a placeholder on the server, then live-updates on the client.
 * Kept isolated so server pages can use it without going client-wide.
 */

export function ClientOnlyClock({ tz }: { tz: string }) {
  const [time, setTime] = useState<string>("··:··")

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: tz,
      })
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [tz])

  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="w-1.5 h-1.5 rounded-full bg-[var(--2pt-green)]"
        aria-hidden
      />
      {time}
    </span>
  )
}
