'use client'

import { useRef, type PointerEvent, type ReactNode } from 'react'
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

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return

    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    el.style.setProperty('--spot-x', `${x}px`)
    el.style.setProperty('--spot-y', `${y}px`)
    el.style.setProperty('--spot-opacity', '1')

    if (tiltStrength > 0) {
      el.style.transform = `perspective(900px) rotateX(${(-py * tiltStrength * 2).toFixed(2)}deg) rotateY(${(px * tiltStrength * 2).toFixed(2)}deg) translateY(-2px)`
    }
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--spot-opacity', '0')
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        'spotlight-card relative overflow-hidden transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform',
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
