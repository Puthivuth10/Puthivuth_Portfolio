'use client'

import { useEffect, useRef } from 'react'

type Snowflake = {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  phase: number
  swayAmp: number
  opacity: number
  rot: number
  vrot: number
  kind: 'dot' | 'crystal'
}

export function SnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Dense, layered winter snowfall (crystals + soft round flakes)
    const count = Math.min(130, Math.max(60, Math.floor((width * height) / 11500)))
    const flakes: Snowflake[] = Array.from({ length: count }, (_, i) => {
      const isCrystal = i % 5 === 0
      const depth = Math.random() // 0 = far, 1 = close
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isCrystal ? 3.8 + depth * 3.8 : 1.3 + depth * 3.2,
        vy: 18 + depth * 44,
        vx: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        swayAmp: 12 + depth * 22,
        opacity: isCrystal ? 0.55 + depth * 0.4 : 0.42 + depth * 0.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.9,
        kind: isCrystal ? 'crystal' : 'dot',
      }
    })

    const drawCrystal = (f: Snowflake, isDark: boolean) => {
      ctx.save()
      ctx.translate(f.x, f.y)
      ctx.rotate(f.rot)
      ctx.lineCap = 'round'
      ctx.lineWidth = Math.max(1, f.r * 0.22)
      ctx.strokeStyle = isDark
        ? `rgba(255, 250, 248, ${f.opacity.toFixed(3)})`
        : `rgba(255, 255, 255, ${Math.min(1, f.opacity + 0.1).toFixed(3)})`
      ctx.shadowBlur = isDark ? 8 : 5
      ctx.shadowColor = isDark ? 'rgba(255, 225, 220, 0.55)' : 'rgba(130, 50, 55, 0.35)'

      const r = f.r
      const b = r * 0.42
      const bx = r * 0.55
      for (let arm = 0; arm < 6; arm++) {
        ctx.rotate(Math.PI / 3)
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(0, -r)
        // Tiny side branches
        ctx.moveTo(0, -bx)
        ctx.lineTo(-b * 0.55, -bx - b * 0.42)
        ctx.moveTo(0, -bx)
        ctx.lineTo(b * 0.55, -bx - b * 0.42)
        ctx.stroke()
      }
      ctx.restore()
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const isDark =
        document.documentElement.classList.contains('dark') ||
        (!document.documentElement.classList.contains('light') &&
          window.matchMedia('(prefers-color-scheme: dark)').matches)

      ctx.clearRect(0, 0, width, height)

      for (const f of flakes) {
        f.phase += dt * 1.1
        f.rot += f.vrot * dt
        f.y += f.vy * dt
        f.x += (f.vx + Math.sin(f.phase) * f.swayAmp) * dt

        if (f.y > height + 14) {
          f.y = -14
          f.x = Math.random() * width
        }
        if (f.x > width + 14) f.x = -14
        if (f.x < -14) f.x = width + 14

        if (f.kind === 'crystal') {
          drawCrystal(f, isDark)
        } else {
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fillStyle = isDark
            ? `rgba(255, 250, 246, ${f.opacity.toFixed(3)})`
            : `rgba(255, 255, 255, ${Math.min(1, f.opacity + 0.1).toFixed(3)})`
          ctx.shadowBlur = isDark ? 7 : 5
          ctx.shadowColor = isDark
            ? 'rgba(255, 232, 225, 0.55)'
            : 'rgba(130, 50, 55, 0.3)'
          ctx.fill()
        }
      }

      ctx.shadowBlur = 0
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  )
}

const BULB_COLORS = [
  { fill: '#E53935', glow: '0 0 12px 3px rgba(229, 57, 53, 0.78)' }, // holly red
  { fill: '#FBC02D', glow: '0 0 12px 3px rgba(251, 192, 45, 0.78)' }, // warm gold
  { fill: '#2E7D32', glow: '0 0 12px 3px rgba(46, 125, 50, 0.75)' }, // pine green
  { fill: '#FFF3E0', glow: '0 0 12px 3px rgba(255, 243, 224, 0.85)' }, // warm white
]

export function ChristmasStringLights() {
  const bulbs = Array.from({ length: 18 }, (_, i) => i)

  return (
    <div
      aria-hidden
      className="pointer-events-none mx-auto -mt-0.5 flex max-w-5xl items-start justify-between px-6 sm:px-10"
    >
      {bulbs.map((i) => {
        const c = BULB_COLORS[i % BULB_COLORS.length]
        const sag = Math.sin((i / (bulbs.length - 1)) * Math.PI) * 6
        return (
          <div
            key={i}
            className="flex flex-col items-center"
            style={{ transform: `translateY(${sag.toFixed(1)}px)` }}
          >
            <span className="h-2 w-[2px] rounded-full bg-emerald-950/65 dark:bg-emerald-900/85" />
            <span className="h-1 w-1.5 rounded-t-[2px] bg-zinc-700" />
            <span
              className="animate-xmas-twinkle h-2.5 w-2 rounded-b-full rounded-t-[3px] sm:h-3 sm:w-2.5"
              style={{
                backgroundColor: c.fill,
                boxShadow: c.glow,
                animationDelay: `${-(i % 5) * 0.42}s`,
                animationDuration: `${1.8 + (i % 4) * 0.35}s`,
              }}
            />
          </div>
        )
      })}
    </div>
  )
}

function FestiveTree({
  className,
  scale = 1,
}: {
  className?: string
  scale?: number
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scale})`, transformOrigin: 'bottom center' }}
    >
      {/* Trunk */}
      <rect x="52" y="130" width="16" height="22" rx="3" fill="#5C3A21" />

      {/* Bottom evergreen tier */}
      <path d="M60 58 L112 132 H8 Z" fill="#14532D" />
      {/* Snow cap on bottom tier */}
      <path
        d="M14 123 Q28 117 42 125 Q60 116 78 124 Q94 117 106 123 L112 132 Q95 137 78 131 Q60 138 42 131 Q24 137 8 132 Z"
        fill="#FFFFFF"
        opacity="0.92"
      />

      {/* Middle tier */}
      <path d="M60 36 L98 96 H22 Z" fill="#166534" />
      <path
        d="M27 89 Q42 82 54 90 Q66 82 80 89 Q90 84 95 90 L98 96 Q84 101 68 95 Q54 102 40 95 Q28 100 22 96 Z"
        fill="#FFFFFF"
        opacity="0.94"
      />

      {/* Top tier */}
      <path d="M60 14 L84 58 H36 Z" fill="#15803D" />
      <path
        d="M40 52 Q52 46 62 53 Q72 46 81 52 L84 58 Q72 62 60 57 Q48 62 36 58 Z"
        fill="#FFFFFF"
        opacity="0.96"
      />

      {/* Gold glowing star topper */}
      <path
        d="M60 1 L63.5 9.5 L72.5 10 L65.5 15.6 L67.8 24.4 L60 19.5 L52.2 24.4 L54.5 15.6 L47.5 10 L56.5 9.5 Z"
        fill="#FACC15"
        className="animate-xmas-twinkle"
        style={{ transformOrigin: '60px 14px', filter: 'drop-shadow(0 0 8px rgba(250,204,21,0.85))' }}
      />

      {/* Festive ornaments */}
      <circle cx="48" cy="70" r="4.5" fill="#DC2626" className="animate-xmas-twinkle" style={{ animationDelay: '-0.3s' }} />
      <circle cx="72" cy="76" r="4" fill="#FACC15" className="animate-xmas-twinkle" style={{ animationDelay: '-1.1s' }} />
      <circle cx="38" cy="108" r="5" fill="#FACC15" className="animate-xmas-twinkle" style={{ animationDelay: '-0.7s' }} />
      <circle cx="62" cy="104" r="4.8" fill="#EF4444" className="animate-xmas-twinkle" style={{ animationDelay: '-1.6s' }} />
      <circle cx="84" cy="112" r="4.5" fill="#FDE68A" className="animate-xmas-twinkle" style={{ animationDelay: '-0.9s' }} />
      <circle cx="58" cy="44" r="3.4" fill="#EF4444" className="animate-xmas-twinkle" style={{ animationDelay: '-1.4s' }} />
    </svg>
  )
}

export function WinterScenery() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Gently swinging Christmas ornaments hanging from the upper corners */}
      <div className="hidden sm:flex fixed left-5 top-0 items-start gap-6 lg:left-10">
        <div
          className="animate-ornament-swing flex flex-col items-center"
          style={{ animationDelay: '-0.6s', transformOrigin: 'top center' }}
        >
          <span className="h-14 w-[1.5px] bg-chart-4/75" />
          <span className="h-2 w-3 rounded-t-[2px] bg-amber-400" />
          <span className="relative size-8 rounded-full bg-gradient-to-br from-red-400 via-red-600 to-red-900 shadow-[0_6px_18px_rgba(220,38,38,0.45)]">
            <span className="absolute left-2 top-1.5 h-2 w-2.5 rounded-full bg-white/60 blur-[1px]" />
          </span>
        </div>
        <div
          className="animate-ornament-swing flex flex-col items-center"
          style={{ animationDelay: '-2.1s', animationDuration: '5.6s', transformOrigin: 'top center' }}
        >
          <span className="h-24 w-[1.5px] bg-chart-4/75" />
          <span className="h-2 w-2.5 rounded-t-[2px] bg-amber-300" />
          <span className="relative size-6 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 shadow-[0_6px_16px_rgba(245,158,11,0.45)]">
            <span className="absolute left-1.5 top-1 h-1.5 w-2 rounded-full bg-white/65 blur-[1px]" />
          </span>
        </div>
      </div>

      <div className="hidden sm:flex fixed right-5 top-0 items-start gap-6 lg:right-10">
        <div
          className="animate-ornament-swing flex flex-col items-center"
          style={{ animationDelay: '-1.3s', animationDuration: '5.4s', transformOrigin: 'top center' }}
        >
          <span className="h-20 w-[1.5px] bg-chart-4/75" />
          <span className="h-2 w-2.5 rounded-t-[2px] bg-amber-300" />
          <span className="relative size-6 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-700 to-emerald-950 shadow-[0_6px_16px_rgba(16,185,129,0.4)]">
            <span className="absolute left-1.5 top-1 h-1.5 w-2 rounded-full bg-white/55 blur-[1px]" />
          </span>
        </div>
        <div
          className="animate-ornament-swing flex flex-col items-center"
          style={{ animationDelay: '-2.8s', transformOrigin: 'top center' }}
        >
          <span className="h-12 w-[1.5px] bg-chart-4/75" />
          <span className="h-2 w-3 rounded-t-[2px] bg-amber-400" />
          <span className="relative size-8 rounded-full bg-gradient-to-br from-red-400 via-red-600 to-red-900 shadow-[0_6px_18px_rgba(220,38,38,0.45)]">
            <span className="absolute left-2 top-1.5 h-2 w-2.5 rounded-full bg-white/60 blur-[1px]" />
          </span>
        </div>
      </div>

      {/* Decorated snowy pine trees flanking the lower corners */}
      <div className="fixed bottom-4 left-1 flex items-end opacity-85 sm:left-4 dark:opacity-90">
        <FestiveTree className="h-28 w-24 sm:h-40 sm:w-32 md:h-48 md:w-36" />
        <FestiveTree className="-ml-8 hidden h-28 w-24 md:block" scale={0.78} />
      </div>

      <div className="fixed bottom-4 right-1 flex items-end opacity-85 sm:right-4 dark:opacity-90">
        <FestiveTree className="-mr-8 hidden h-28 w-24 md:block" scale={0.82} />
        <FestiveTree className="h-28 w-24 sm:h-40 sm:w-32 md:h-48 md:w-36" />
      </div>

      {/* Rolling fluffy snowy hills / drifts along the bottom edge */}
      <svg
        viewBox="0 0 1440 130"
        preserveAspectRatio="none"
        className="fixed bottom-0 left-0 h-16 w-full sm:h-24"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Distant frost hill */}
        <path
          d="M0 78 Q220 28 480 68 T980 54 T1440 72 V130 H0 Z"
          className="fill-white/55 dark:fill-slate-100/20"
        />
        {/* Foreground snowy drift */}
        <path
          d="M0 88 Q180 54 360 84 T740 76 T1120 82 T1440 66 V130 H0 Z"
          className="fill-white/85 dark:fill-slate-100/35"
        />
        {/* Soft snow crest highlight */}
        <path
          d="M0 98 Q260 66 560 96 T1140 90 T1440 96 V130 H0 Z"
          className="fill-white dark:fill-white/25"
        />
      </svg>
    </div>
  )
}

export function SnowCap({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 22"
      preserveAspectRatio="none"
      className={`pointer-events-none h-4 w-full select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 10 Q28 0 64 9 Q104 1 146 11 Q188 0 232 9 Q276 2 318 11 Q360 1 400 10 V22 H0 Z"
        className="fill-white/95 dark:fill-white/85"
      />
      <path
        d="M0 10 Q28 0 64 9 Q104 1 146 11 Q188 0 232 9 Q276 2 318 11 Q360 1 400 10"
        fill="none"
        stroke="rgba(180, 48, 48, 0.14)"
        strokeWidth="1.2"
      />
    </svg>
  )
}
