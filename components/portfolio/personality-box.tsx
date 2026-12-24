'use client'

import { useEffect, useRef } from 'react'
import { SnowCap } from './christmas-effects'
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
  startX: number // 0..1 fraction of available space
  startY: number // 0..1 fraction of available space
  vx: number // px per second
  vy: number // px per second
  rot: number // resting base angle (deg)
  vrot: number // gentle spin swing rate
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
    }))

    const pad = 10

    const initPositions = () => {
      const sw = stage.clientWidth
      const sh = stage.clientHeight
      traits.forEach((trait, i) => {
        const el = itemRefs.current[i]
        if (!el) return
        const maxX = Math.max(pad, sw - el.offsetWidth - pad)
        const maxY = Math.max(pad, sh - el.offsetHeight - pad)
        state[i].x = pad + trait.startX * (maxX - pad)
        state[i].y = pad + trait.startY * (maxY - pad)
        el.style.transform = `translate3d(${state[i].x}px, ${state[i].y}px, 0) rotate(${state[i].angle}deg)`
        el.style.opacity = '1'
      })
    }

    initPositions()

    const clampAll = () => {
      const sw = stage.clientWidth
      const sh = stage.clientHeight
      traits.forEach((_, i) => {
        const el = itemRefs.current[i]
        if (!el) return
        const maxX = Math.max(pad, sw - el.offsetWidth - pad)
        const maxY = Math.max(pad, sh - el.offsetHeight - pad)
        state[i].x = Math.min(Math.max(state[i].x, pad), maxX)
        state[i].y = Math.min(Math.max(state[i].y, pad), maxY)
        el.style.transform = `translate3d(${state[i].x}px, ${state[i].y}px, 0) rotate(${state[i].angle}deg)`
      })
    }

    window.addEventListener('resize', clampAll)

    if (reducedMotion) {
      return () => window.removeEventListener('resize', clampAll)
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const sw = stage.clientWidth
      const sh = stage.clientHeight
      const t = now / 1000
      const gap = 8

      // Move and bounce off stage walls
      traits.forEach((_, i) => {
        const el = itemRefs.current[i]
        if (!el || hoveredRef.current === i) return

        const s = state[i]
        s.x += s.vx * dt
        s.y += s.vy * dt

        const maxX = Math.max(pad, sw - el.offsetWidth - pad)
        const maxY = Math.max(pad, sh - el.offsetHeight - pad)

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
      })

      // Gently separate overlapping pills so text stays clearly readable
      for (let i = 0; i < traits.length; i++) {
        const elA = itemRefs.current[i]
        if (!elA) continue
        const a = state[i]
        const wA = elA.offsetWidth
        const hA = elA.offsetHeight

        for (let j = i + 1; j < traits.length; j++) {
          const elB = itemRefs.current[j]
          if (!elB) continue
          const b = state[j]
          const wB = elB.offsetWidth
          const hB = elB.offsetHeight

          const ax = a.x + wA / 2
          const ay = a.y + hA / 2
          const bx = b.x + wB / 2
          const by = b.y + hB / 2

          const overlapX = (wA + wB) / 2 + gap - Math.abs(ax - bx)
          const overlapY = (hA + hB) / 2 + gap - Math.abs(ay - by)

          if (overlapX > 0 && overlapY > 0) {
            const aPinned = hoveredRef.current === i
            const bPinned = hoveredRef.current === j

            if (overlapX < overlapY) {
              const dir = ax < bx ? -1 : 1
              if (!aPinned && !bPinned) {
                a.x += dir * (overlapX / 2)
                b.x -= dir * (overlapX / 2)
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
                a.y += dir * (overlapY / 2)
                b.y -= dir * (overlapY / 2)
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

      // Clamp back inside walls and apply smooth transforms
      traits.forEach((trait, i) => {
        const el = itemRefs.current[i]
        if (!el) return
        const s = state[i]
        const maxX = Math.max(pad, sw - el.offsetWidth - pad)
        const maxY = Math.max(pad, sh - el.offsetHeight - pad)
        s.x = Math.min(Math.max(s.x, pad), maxX)
        s.y = Math.min(Math.max(s.y, pad), maxY)

        if (hoveredRef.current !== i) {
          s.angle = trait.rot + Math.sin(t * trait.vrot + i * 1.3) * 2
          el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.angle}deg)`
        } else {
          el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(0deg) scale(1.08)`
        }
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', clampAll)
    }
  }, [])

  return (
    <div className="relative mt-8 sm:mt-10">
      <SnowCap className="absolute -top-2.5 left-4 right-4 z-20 w-[calc(100%-2rem)]" />
      <div className="animate-bio-aurora glass-rim relative overflow-hidden rounded-3xl border border-border/80 bg-card/85 backdrop-blur-md transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/15">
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
                className={`inline-flex items-center whitespace-nowrap rounded-full border border-border/80 bg-background/90 font-medium text-foreground shadow-sm shadow-foreground/5 backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-200 hover:border-foreground/35 hover:bg-card hover:shadow-lg hover:shadow-foreground/12 ${sizeStyles[trait.size]}`}
              >
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                {trait.label}
              </span>
            </div>
          )
        })}
      </div>
      </div>
    </div>
  )
}
