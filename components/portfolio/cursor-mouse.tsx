'use client'

import { useEffect, useRef } from 'react'

type PawPrint = {
  x: number
  y: number
  angle: number
  side: -1 | 1
  born: number
}

type Crumb = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  vrot: number
  born: number
  life: number
  color: string
}

const PRINT_LIFE_MS = 4800
const PRINT_SPACING = 22
const MAX_PRINTS = 90
const IDLE_BEFORE_EAT_MS = 220
const CRUMB_COLORS = ['#FFD85A', '#F4B429', '#FFE57A', '#E5A31E']
const PAW_TOES = [
  { tx: -2.4, ty: -0.7, r: 0.9 },
  { tx: -0.85, ty: -2.1, r: 0.95 },
  { tx: 0.85, ty: -2.1, r: 0.95 },
  { tx: 2.4, ty: -0.7, r: 0.9 },
] as const

function resolvePrintRgb(darkQuery: MediaQueryList): string {
  const isDark =
    document.documentElement.classList.contains('dark') ||
    (!document.documentElement.classList.contains('light') && darkQuery.matches)
  return isDark ? '245, 224, 195' : '68, 52, 42'
}

export function CursorMouse() {
  const mouseRef = useRef<HTMLDivElement | null>(null)
  const bodyRef = useRef<SVGGElement | null>(null)
  const headRef = useRef<SVGGElement | null>(null)
  const tailRef = useRef<SVGPathElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const mouseEl = mouseRef.current
    const bodyEl = bodyRef.current
    const headEl = headRef.current
    const tailEl = tailRef.current
    const canvas = canvasRef.current
    if (!mouseEl || !bodyEl || !headEl || !tailEl || !canvas) return

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
    let printRgb = resolvePrintRgb(darkQuery)
    const updateThemeColor = () => {
      printRgb = resolvePrintRgb(darkQuery)
    }

    const themeObserver = new MutationObserver(updateThemeColor)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    darkQuery.addEventListener('change', updateThemeColor)

    let vw = window.innerWidth
    let vh = window.innerHeight

    const resize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      // Cap DPR at 1.5 for crisp tiny prints/crumbs with much lower fill-rate cost
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      canvas.style.width = `${vw}px`
      canvas.style.height = `${vh}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    let targetX = vw * 0.5
    let targetY = vh * 0.35
    let x = targetX
    let y = targetY
    let angle = 0
    let lastPrintX = x
    let lastPrintY = y
    let side: -1 | 1 = 1
    let visible = false
    let rafId = 0
    let running = false
    let tailPhase = 0
    let lastMoveTime = performance.now()
    let lastNibbleTime = 0
    let eatPhase = 0
    let lastFrameTime = performance.now()
    let canvasDirty = false
    let wasEating = false
    const prints: PawPrint[] = []
    const crumbs: Crumb[] = []

    const drawPaw = (p: PawPrint, alpha: number) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle + Math.PI / 2)
      ctx.fillStyle = `rgba(${printRgb}, ${alpha.toFixed(3)})`

      ctx.beginPath()
      ctx.ellipse(0, 2.2, 2.2, 1.8, 0, 0, Math.PI * 2)
      ctx.fill()

      for (let i = 0; i < PAW_TOES.length; i++) {
        const toe = PAW_TOES[i]
        ctx.beginPath()
        ctx.arc(toe.tx, toe.ty, toe.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
    }

    const spawnCrumbs = (cx: number, cy: number, now: number) => {
      const count = 2 + Math.floor(Math.random() * 2)
      for (let i = 0; i < count; i++) {
        const spread = angle + (Math.random() - 0.5) * 1.9
        const spd = 28 + Math.random() * 44
        crumbs.push({
          x: cx,
          y: cy,
          vx: Math.cos(spread) * spd,
          vy: Math.sin(spread) * spd - (18 + Math.random() * 24),
          size: 1.8 + Math.random() * 2.1,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 8,
          born: now,
          life: 520 + Math.random() * 280,
          color: CRUMB_COLORS[Math.floor(Math.random() * CRUMB_COLORS.length)],
        })
      }
      if (crumbs.length > 48) {
        crumbs.splice(0, crumbs.length - 48)
      }
    }

    const startLoop = () => {
      if (running || document.hidden) return
      running = true
      lastFrameTime = performance.now()
      rafId = requestAnimationFrame(loop)
    }

    const stopLoop = () => {
      if (!running) return
      running = false
      cancelAnimationFrame(rafId)
    }

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      lastMoveTime = performance.now()
      if (!visible) {
        visible = true
        x = targetX - 28
        y = targetY + 18
        lastPrintX = x
        lastPrintY = y
        mouseEl.style.opacity = '1'
      }
      startLoop()
    }

    const onLeave = () => {
      visible = false
      mouseEl.style.opacity = '0'
    }

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop()
      } else if (visible || prints.length > 0 || crumbs.length > 0) {
        startLoop()
      }
    }

    const loop = (now: number) => {
      if (!running) return
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05)
      lastFrameTime = now

      const dx = targetX - x
      const dy = targetY - y
      const dist = Math.hypot(dx, dy)

      const idleMs = now - lastMoveTime
      const nearCheese = dist <= 34
      const isEating = visible && idleMs > IDLE_BEFORE_EAT_MS && nearCheese

      const stopRadius = isEating ? 15 : 22
      let speed = 0
      if (visible) {
        if (dist > stopRadius) {
          const pull = Math.min(0.12, (dist - stopRadius) * 0.0085 + 0.045)
          const moveX = dx * pull
          const moveY = dy * pull
          x += moveX
          y += moveY
          speed = Math.hypot(moveX, moveY)

          const desired = Math.atan2(dy, dx)
          let diff = desired - angle
          while (diff > Math.PI) diff -= Math.PI * 2
          while (diff < -Math.PI) diff += Math.PI * 2
          angle += diff * 0.22
        } else if (isEating && dist > 6) {
          const desired = Math.atan2(dy, dx)
          let diff = desired - angle
          while (diff > Math.PI) diff -= Math.PI * 2
          while (diff < -Math.PI) diff += Math.PI * 2
          angle += diff * 0.25
        }

        // Dynamic tail wiggle (happy fast wag when munching!)
        tailPhase += isEating ? 0.34 : 0.12 + Math.min(speed * 0.045, 0.35)
        const tailAmp = isEating ? 7.5 : 3 + Math.min(speed * 0.9, 6)
        const sway = Math.sin(tailPhase) * tailAmp
        const sway2 = Math.cos(tailPhase * 0.9) * (tailAmp * 0.8)
        tailEl.setAttribute(
          'd',
          `M -12 0 Q -20 ${sway.toFixed(1)}, -28 ${(-sway2 * 0.7).toFixed(1)} T -38 ${(sway * 0.8).toFixed(1)}`,
        )

        // Eating munch animation + flying golden cheese crumbs
        if (isEating) {
          wasEating = true
          eatPhase += dt * 16
          const nibble = Math.max(0, Math.sin(eatPhase))
          const lunge = nibble * 3.8
          const stretchX = 1 + nibble * 0.07
          const squashY = 1 - nibble * 0.06
          const headShake = Math.sin(eatPhase * 2) * 3.2

          bodyEl.setAttribute(
            'transform',
            `translate(${(lunge * 0.45).toFixed(2)}, 0) scale(${stretchX.toFixed(3)}, ${squashY.toFixed(3)})`,
          )
          headEl.setAttribute(
            'transform',
            `translate(${(lunge * 0.95).toFixed(2)}, 0) rotate(${headShake.toFixed(2)} 9 0)`,
          )

          if (now - lastNibbleTime > 240 && nibble > 0.82) {
            lastNibbleTime = now
            const noseX = x + Math.cos(angle) * 18
            const noseY = y + Math.sin(angle) * 18
            spawnCrumbs(noseX, noseY, now)
          }
        } else if (wasEating) {
          wasEating = false
          bodyEl.setAttribute('transform', 'translate(0, 0) scale(1, 1)')
          headEl.setAttribute('transform', 'translate(0, 0) rotate(0 9 0)')
        }

        // Stamp alternating left/right paw prints wherever the mouse scurries
        const printDist = Math.hypot(x - lastPrintX, y - lastPrintY)
        if (printDist >= PRINT_SPACING) {
          const perpAngle = angle + (Math.PI / 2) * side
          const offset = 6.5
          prints.push({
            x: x - Math.cos(angle) * 6 + Math.cos(perpAngle) * offset,
            y: y - Math.sin(angle) * 6 + Math.sin(perpAngle) * offset,
            angle,
            side,
            born: now,
          })
          if (prints.length > MAX_PRINTS) prints.shift()
          lastPrintX = x
          lastPrintY = y
          side = side === 1 ? -1 : 1
        }

        const bob = speed > 0.4 ? Math.sin(tailPhase * 1.4) * 1.5 : 0
        mouseEl.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + bob).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(3)}rad)`
      }

      // Only clear/repaint canvas when there are active footprints/crumbs or once when emptying
      if (prints.length > 0 || crumbs.length > 0) {
        canvasDirty = true
        ctx.clearRect(0, 0, vw, vh)

        for (let i = prints.length - 1; i >= 0; i--) {
          const p = prints[i]
          const age = now - p.born
          if (age >= PRINT_LIFE_MS) {
            prints.splice(i, 1)
            continue
          }
          const progress = age / PRINT_LIFE_MS
          drawPaw(p, (1 - progress * progress) * 0.38)
        }

        for (let i = crumbs.length - 1; i >= 0; i--) {
          const c = crumbs[i]
          const age = now - c.born
          if (age >= c.life) {
            crumbs.splice(i, 1)
            continue
          }
          c.vy += 170 * dt
          c.x += c.vx * dt
          c.y += c.vy * dt
          c.rot += c.vrot * dt

          ctx.save()
          ctx.translate(c.x, c.y)
          ctx.rotate(c.rot)
          ctx.globalAlpha = Math.max(0, 1 - age / c.life)
          ctx.fillStyle = c.color
          ctx.strokeStyle = 'rgba(107, 63, 10, 0.45)'
          ctx.lineWidth = 0.6
          ctx.beginPath()
          ctx.roundRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.85, 0.7)
          ctx.fill()
          ctx.stroke()
          ctx.restore()
        }
      } else if (canvasDirty) {
        canvasDirty = false
        ctx.clearRect(0, 0, vw, vh)
      }

      // Keep running while mouse is visible or particles are fading; sleep completely otherwise
      if (visible || prints.length > 0 || crumbs.length > 0) {
        rafId = requestAnimationFrame(loop)
      } else {
        running = false
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stopLoop()
      themeObserver.disconnect()
      darkQuery.removeEventListener('change', updateThemeColor)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
      />

      <div
        ref={mouseRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[5] opacity-0 transition-opacity duration-500 will-change-transform"
      >
        <svg
          width="74"
          height="40"
          viewBox="-44 -20 74 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.18)]"
        >
          <path
            ref={tailRef}
            d="M -12 0 Q -20 4, -28 -2 T -38 3"
            stroke="#E9A6B2"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />

          <g ref={bodyRef}>
            <ellipse
              cx="-1.5"
              cy="0"
              rx="12.5"
              ry="7.8"
              className="fill-[#9C8D82] dark:fill-[#CFC3B8]"
            />
            <ellipse
              cx="-3"
              cy="-1.8"
              rx="7.5"
              ry="3.6"
              className="fill-[#B7A99E]/55 dark:fill-[#EAE0D6]/45"
            />
          </g>

          <g ref={headRef}>
            <ellipse
              cx="9.5"
              cy="0"
              rx="6.2"
              ry="4.8"
              className="fill-[#9C8D82] dark:fill-[#CFC3B8]"
            />

            <circle cx="6.2" cy="-6.2" r="4.1" className="fill-[#9C8D82] dark:fill-[#CFC3B8]" />
            <circle cx="6.2" cy="-6.2" r="2.3" fill="#E9A6B2" />

            <circle cx="6.2" cy="6.2" r="4.1" className="fill-[#9C8D82] dark:fill-[#CFC3B8]" />
            <circle cx="6.2" cy="6.2" r="2.3" fill="#E9A6B2" />

            <g
              stroke="currentColor"
              strokeWidth="0.9"
              strokeLinecap="round"
              className="text-foreground/45"
            >
              <line x1="13" y1="-2.5" x2="18.5" y2="-6.2" />
              <line x1="13.8" y1="-1.2" x2="19.5" y2="-2.2" />
              <line x1="13.8" y1="1.2" x2="19.5" y2="2.2" />
              <line x1="13" y1="2.5" x2="18.5" y2="6.2" />
            </g>

            <circle cx="10.8" cy="-2.2" r="1.05" className="fill-[#2A221E]" />
            <circle cx="10.8" cy="2.2" r="1.05" className="fill-[#2A221E]" />
            <circle cx="11.15" cy="-2.55" r="0.32" fill="#FFFFFF" />
            <circle cx="11.15" cy="1.85" r="0.32" fill="#FFFFFF" />

            <circle cx="15.8" cy="0" r="1.55" fill="#E4889A" />
          </g>
        </svg>
      </div>
    </>
  )
}
