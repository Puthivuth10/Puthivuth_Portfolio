'use client'

import { useEffect, useRef } from 'react'
import {
  Anchor,
  Compass,
  Gem,
  HandHeart,
  Handshake,
  Lightbulb,
  Scale,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Trait = {
  label: string
  icon: LucideIcon
  size: 'sm' | 'md' | 'lg'
  startX: number
  startY: number
  vx: number
  vy: number
  rot: number
  vrot: number
}

const traits: Trait[] = [
  { label: 'Ambivert', icon: Scale, size: 'md', startX: 0.06, startY: 0.10, vx: 16, vy: 11, rot: -2.5, vrot: 0.45 },
  { label: 'Responsibility', icon: ShieldCheck, size: 'lg', startX: 0.46, startY: 0.08, vx: -13, vy: 12, rot: 2, vrot: 0.4 },
  { label: 'Ambition', icon: Target, size: 'md', startX: 0.84, startY: 0.14, vx: -15, vy: 10, rot: -2.5, vrot: 0.5 },
  { label: 'Innovation', icon: Lightbulb, size: 'lg', startX: 0.18, startY: 0.46, vx: 14, vy: -12, rot: 2.5, vrot: 0.42 },
  { label: 'Extraversion', icon: Users, size: 'md', startX: 0.58, startY: 0.46, vx: -15, vy: -11, rot: -1.5, vrot: 0.46 },
  { label: 'Emotional Stability', icon: Anchor, size: 'lg', startX: 0.06, startY: 0.84, vx: 12, vy: -11, rot: 1.5, vrot: 0.38 },
  { label: 'Openness', icon: Compass, size: 'sm', startX: 0.34, startY: 0.28, vx: -17, vy: 13, rot: -3, vrot: 0.52 },
  { label: 'Helpfulness', icon: HandHeart, size: 'md', startX: 0.80, startY: 0.80, vx: -12, vy: -13, rot: 2.5, vrot: 0.44 },
  { label: 'Loyalty', icon: Handshake, size: 'sm', startX: 0.48, startY: 0.84, vx: 16, vy: -10, rot: -2, vrot: 0.48 },
  { label: 'Honesty', icon: Gem, size: 'md', startX: 0.88, startY: 0.48, vx: -14, vy: 12, rot: 2.5, vrot: 0.43 },
]

const sizeStyles: Record<Trait['size'], string> = {
  sm: 'gap-2 px-3.5 py-2 text-xs sm:text-sm',
  md: 'gap-2.5 px-4 py-2.5 text-sm',
  lg: 'gap-2.5 px-5 py-2.5 text-sm sm:text-base font-semibold',
}

export function PersonalityBox() {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const hoveredRef = useRef<number | null>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const state = traits.map((trait) => ({
      x: 0,
      y: 0,
      vx: trait.vx,
      vy: trait.vy,
      angle: trait.rot,
      w: 0,
      h: 0,
      wasHovered: false,
    }))

    const pad = 10
    const gap = 8
    let sw = stage.clientWidth
    let sh = stage.clientHeight

    // Measure pill dimensions once (and on resize), never inside the rAF tick
    const measureAndClamp = (init: boolean) => {
      sw = stage.clientWidth
      sh = stage.clientHeight
      for (let i = 0; i < traits.length; i++) {
        const el = itemRefs.current[i]
        if (!el) continue
        const s = state[i]
        s.w = el.offsetWidth
        s.h = el.offsetHeight
        const maxX = Math.max(pad, sw - s.w - pad)
        const maxY = Math.max(pad, sh - s.h - pad)
        if (init) {
          s.x = pad + traits[i].startX * (maxX - pad)
          s.y = pad + traits[i].startY * (maxY - pad)
          el.style.opacity = '1'
        } else {
          s.x = Math.min(Math.max(s.x, pad), maxX)
          s.y = Math.min(Math.max(s.y, pad), maxY)
        }
        el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.angle.toFixed(1)}deg)`
      }
    }

    measureAndClamp(true)

    const resizeObserver = new ResizeObserver(() => measureAndClamp(false))
    resizeObserver.observe(stage)

    if (reducedMotion) {
      return () => resizeObserver.disconnect()
    }

    let rafId = 0
    let running = false
    let inView = true
    let lastTime = performance.now()

    const tick = (now: number) => {
      if (!running) return
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const t = now / 1000
      const hovered = hoveredRef.current

      // Move and bounce off cached stage walls
      for (let i = 0; i < traits.length; i++) {
        if (hovered === i) continue
        const s = state[i]
        s.x += s.vx * dt
        s.y += s.vy * dt

        const maxX = Math.max(pad, sw - s.w - pad)
        const maxY = Math.max(pad, sh - s.h - pad)

        if (s.x <= pad) {
          s.x = pad
          s.vx = Math.abs(s.vx)
        } else if (s.x >= maxX) {
          s.x = maxX
          s.vx = -Math.abs(s.vx)
        }

        if (s.y <= pad) {
          s.y = pad
          s.vy = Math.abs(s.vy)
        } else if (s.y >= maxY) {
          s.y = maxY
          s.vy = -Math.abs(s.vy)
        }
      }

      // Gently separate overlapping pills using cached sizes (zero layout thrash)
      for (let i = 0; i < traits.length; i++) {
        const a = state[i]
        for (let j = i + 1; j < traits.length; j++) {
          const b = state[j]

          const ax = a.x + a.w * 0.5
          const ay = a.y + a.h * 0.5
          const bx = b.x + b.w * 0.5
          const by = b.y + b.h * 0.5

          const overlapX = (a.w + b.w) * 0.5 + gap - Math.abs(ax - bx)
          const overlapY = (a.h + b.h) * 0.5 + gap - Math.abs(ay - by)

          if (overlapX > 0 && overlapY > 0) {
            const aPinned = hovered === i
            const bPinned = hovered === j

            if (overlapX < overlapY) {
              const dir = ax < bx ? -1 : 1
              if (!aPinned && !bPinned) {
                a.x += dir * (overlapX * 0.5)
                b.x -= dir * (overlapX * 0.5)
                const tmp = a.vx
                a.vx = b.vx
                b.vx = tmp
              } else if (!aPinned) {
                a.x += dir * overlapX
                a.vx = dir * Math.abs(a.vx)
              } else if (!bPinned) {
                b.x -= dir * overlapX
                b.vx = -dir * Math.abs(b.vx)
              }
            } else {
              const dir = ay < by ? -1 : 1
              if (!aPinned && !bPinned) {
                a.y += dir * (overlapY * 0.5)
                b.y -= dir * (overlapY * 0.5)
                const tmp = a.vy
                a.vy = b.vy
                b.vy = tmp
              } else if (!aPinned) {
                a.y += dir * overlapY
                a.vy = dir * Math.abs(a.vy)
              } else if (!bPinned) {
                b.y -= dir * overlapY
                b.vy = -dir * Math.abs(b.vy)
              }
            }
          }
        }
      }

      // Clamp and apply GPU transforms
      for (let i = 0; i < traits.length; i++) {
        const el = itemRefs.current[i]
        if (!el) continue
        const s = state[i]
        const maxX = Math.max(pad, sw - s.w - pad)
        const maxY = Math.max(pad, sh - s.h - pad)
        s.x = Math.min(Math.max(s.x, pad), maxX)
        s.y = Math.min(Math.max(s.y, pad), maxY)

        if (hovered === i) {
          if (!s.wasHovered) {
            s.wasHovered = true
            el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(0deg) scale(1.08)`
          }
        } else {
          s.wasHovered = false
          s.angle = traits[i].rot + Math.sin(t * traits[i].vrot + i * 1.3) * 2
          el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.angle.toFixed(1)}deg)`
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    const start = () => {
      if (running || !inView || document.hidden) return
      running = true
      lastTime = performance.now()
      rafId = requestAnimationFrame(tick)
    }

    const stop = () => {
      if (!running) return
      running = false
      cancelAnimationFrame(rafId)
    }

    // Pause roaming physics when scrolled off-screen or tab is hidden
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) start()
        else stop()
      },
      { rootMargin: '80px 0px' },
    )
    io.observe(stage)

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      io.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="animate-bio-aurora glass-rim relative mt-8 overflow-hidden rounded-3xl border border-border/80 bg-card/85 backdrop-blur-md transition-shadow duration-300 hover:shadow-2xl hover:shadow-foreground/10 sm:mt-10">
      <div className="flex items-center justify-between border-b border-border/60 bg-background/35 px-5 py-3 sm:px-6 sm:py-3.5 md:px-8">
        <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-xs">
          <span className="size-1.5 rounded-full bg-muted-foreground/60" aria-hidden />
          Personality
        </span>
        <span className="font-mono text-[11px] text-muted-foreground/80">
          {traits.length} traits
        </span>
      </div>

      <div
        ref={stageRef}
        className="pinboard-surface relative h-72 w-full overflow-hidden sm:h-64 md:h-56"
      >
        {traits.map((trait, index) => {
          const Icon = trait.icon
          return (
            <div
              key={trait.label}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              onMouseEnter={() => {
                hoveredRef.current = index
              }}
              onMouseLeave={() => {
                if (hoveredRef.current === index) hoveredRef.current = null
              }}
              className="absolute left-0 top-0 z-10 cursor-default opacity-0 will-change-transform transition-opacity duration-300 hover:z-30"
            >
              <span
                className={`inline-flex items-center whitespace-nowrap rounded-full border border-border/80 bg-background/95 font-medium text-foreground shadow-sm shadow-foreground/5 transition-[border-color,box-shadow,background-color] duration-200 hover:border-foreground/35 hover:bg-card hover:shadow-lg hover:shadow-foreground/12 ${sizeStyles[trait.size]}`}
              >
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                {trait.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
