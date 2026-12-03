"use client"

import { useEffect, useRef, useState } from "react"

/**
 * CursorGlow — global signature element. A soft green halo that trails
 * the pointer across the viewport, lerping toward the mouse each frame
 * so it reads organic rather than snappy. Disabled for touch devices
 * and when the user has reduced-motion preferences. Blend mode is
 * screen so it adds light rather than opaquing content.
 */

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(true)

  useEffect(() => {
    const isTouch =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isTouch || prefersReduced) {
      setEnabled(false)
      return
    }

    const el = ref.current
    if (!el) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let currentX = targetX
    let currentY = targetY
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.12
      currentY += (targetY - currentY) * 0.12
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    rafId = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed top-0 left-0 w-[520px] h-[520px] pointer-events-none z-[9999]"
      style={{
        background:
          "radial-gradient(circle, rgba(74,222,128,0.14) 0%, rgba(74,222,128,0.06) 30%, transparent 65%)",
        mixBlendMode: "screen",
        willChange: "transform",
      }}
    />
  )
}
