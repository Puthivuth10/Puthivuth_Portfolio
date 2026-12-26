import type { CSSProperties } from 'react'

const motes = [
  { left: '8%', top: '76%', size: 6, duration: 15, delay: -2, drift: 26 },
  { left: '19%', top: '52%', size: 5, duration: 19, delay: -8, drift: -22 },
  { left: '31%', top: '84%', size: 7, duration: 17, delay: -11, drift: 18 },
  { left: '46%', top: '64%', size: 5, duration: 21, delay: -5, drift: -28 },
  { left: '58%', top: '88%', size: 6, duration: 16, delay: -13, drift: 20 },
  { left: '71%', top: '58%', size: 5, duration: 20, delay: -3, drift: -24 },
  { left: '83%', top: '78%', size: 7, duration: 18, delay: -9, drift: 22 },
  { left: '92%', top: '46%', size: 5, duration: 22, delay: -14, drift: -18 },
]

export function PageBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Subtle cozy desk-mat dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            'radial-gradient(color-mix(in oklch, var(--foreground) 18%, transparent) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 85% 80% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 35%, black 35%, transparent 100%)',
        }}
      />

      {/* Soft radial-gradient ambient orbs (zero GPU blur-filter cost, identical warm/cool glow) */}
      <div
        className="animate-float absolute -left-48 -top-16 h-[44rem] w-[44rem] rounded-full"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklch, var(--primary) 16%, transparent) 0%, transparent 65%)',
        }}
      />
      <div
        className="animate-float-delayed absolute -right-40 top-[28%] h-[40rem] w-[40rem] rounded-full"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklch, var(--chart-2) 14%, transparent) 0%, transparent 65%)',
        }}
      />
      <div
        className="animate-float absolute -bottom-16 left-[14%] h-[42rem] w-[42rem] rounded-full [animation-delay:4s]"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklch, var(--chart-3) 13%, transparent) 0%, transparent 65%)',
        }}
      />
      <div
        className="animate-float-delayed absolute right-[8%] -top-10 h-[26rem] w-[26rem] rounded-full [animation-delay:2s]"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklch, var(--chart-4) 15%, transparent) 0%, transparent 65%)',
        }}
      />

      {/* Warm floating ambient motes (radial gradient instead of box-shadow glow) */}
      {motes.map((m, i) => (
        <span
          key={i}
          className="animate-mote absolute rounded-full"
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              background:
                'radial-gradient(circle, color-mix(in oklch, var(--primary) 75%, transparent) 0%, transparent 70%)',
              animationDuration: `${m.duration}s`,
              animationDelay: `${m.delay}s`,
              '--mote-drift': `${m.drift}px`,
            } as CSSProperties
          }
        />
      ))}

      {/* Soft edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, transparent 45%, color-mix(in oklch, var(--background) 68%, transparent) 100%)',
        }}
      />
    </div>
  )
}
