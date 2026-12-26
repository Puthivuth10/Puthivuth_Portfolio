'use client'

import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  tiltStrength?: number
  spotlightRadius?: number
}

export function SpotlightCard({
  children,
  className,
  tiltStrength = 5,
  spotlightRadius = 280,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const rectRef = useRef<DOMRect | null>(null)
  const rafRef = useRef(0)
  const pendingRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleEnter = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    rectRef.current = el.getBoundingClientRect()
  }

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return

    const rect = rectRef.current ?? el.getBoundingClientRect()
    rectRef.current = rect
    pendingRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }

    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0
      const pt = pendingRef.current
      if (!pt || !ref.current) return

      const node = ref.current
      const px = pt.x / rect.width - 0.5
      const py = pt.y / rect.height - 0.5

      node.style.setProperty('--spot-x', `${pt.x.toFixed(1)}px`)
      node.style.setProperty('--spot-y', `${pt.y.toFixed(1)}px`)
      node.style.setProperty('--spot-opacity', '1')

      if (tiltStrength > 0) {
        node.style.transform = `perspective(900px) rotateX(${(-py * tiltStrength * 2).toFixed(2)}deg) rotateY(${(px * tiltStrength * 2).toFixed(2)}deg) translateY(-2px)`
      }
    })
  }

  const handleLeave = () => {
    rectRef.current = null
    pendingRef.current = null
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    const el = ref.current
    if (!el) return
    el.style.setProperty('--spot-opacity', '0')
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
  }

  return (
    <div
      ref={ref}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        'spotlight-card relative overflow-hidden transition-[transform,border-color,box-shadow] duration-300 ease-out',
        className,
      )}
      style={
        {
          '--spot-x': '50%',
          '--spot-y': '50%',
          '--spot-opacity': '0',
          '--spot-radius': `${spotlightRadius}px`,
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity)',
          background:
            'radial-gradient(var(--spot-radius) circle at var(--spot-x) var(--spot-y), color-mix(in oklch, var(--primary) 16%, transparent), transparent 65%)',
        }}
      />
      {children}
    </div>
  )
}
