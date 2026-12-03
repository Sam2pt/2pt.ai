"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

// Plays the site-scroll loop only while the frame is on screen, so the
// first thing a visitor sees is the top of the homepage.
export function SiteScrollFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <figure ref={ref} className={`group relative ${playing ? "is-playing" : ""}`}>
      {children}
    </figure>
  )
}
