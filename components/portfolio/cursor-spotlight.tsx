'use client'

import { useEffect, useRef } from 'react'

export function CursorSpotlight() {
  const glowRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el) return

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reducedMotion) return

    let targetX = window.innerWidth * 0.5
    let targetY = window.innerHeight * 0.25
    let currentX = targetX
    let currentY = targetY
    let visible = false
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!visible) {
        visible = true
        el.style.opacity = '1'
      }
    }

    const onLeave = () => {
      visible = false
      el.style.opacity = '0'
    }

    const loop = () => {
      currentX += (targetX - currentX) * 0.1
      currentY += (targetY - currentY) * 0.1
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-700 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, color-mix(in oklch, var(--primary) 16%, transparent) 0%, color-mix(in oklch, var(--chart-2) 6%, transparent) 38%, transparent 72%)',
      }}
    />
  )
}
