import type { CSSProperties } from 'react'

const motes = [
  { left: '8%', top: '76%', size: 3, duration: 15, delay: -2, drift: 26 },
  { left: '19%', top: '52%', size: 2.5, duration: 19, delay: -8, drift: -22 },
  { left: '31%', top: '84%', size: 3.5, duration: 17, delay: -11, drift: 18 },
  { left: '46%', top: '64%', size: 2.5, duration: 21, delay: -5, drift: -28 },
  { left: '58%', top: '88%', size: 3, duration: 16, delay: -13, drift: 20 },
  { left: '71%', top: '58%', size: 2.5, duration: 20, delay: -3, drift: -24 },
  { left: '83%', top: '78%', size: 3.5, duration: 18, delay: -9, drift: 22 },
  { left: '92%', top: '46%', size: 2.5, duration: 22, delay: -14, drift: -18 },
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

      {/* Ambient warm lantern + cool twilight aurora orbs */}
      <div className="animate-float absolute -left-32 top-8 h-[32rem] w-[32rem] rounded-full bg-primary/[0.14] blur-[95px] dark:bg-primary/[0.13]" />
      <div className="animate-float-delayed absolute -right-24 top-[36%] h-[28rem] w-[28rem] rounded-full bg-chart-2/[0.12] blur-[95px] dark:bg-chart-2/[0.12]" />
      <div className="animate-float absolute bottom-8 left-[22%] h-[28rem] w-[28rem] rounded-full bg-chart-3/[0.10] blur-[105px] [animation-delay:4s] dark:bg-chart-3/[0.14]" />
      <div className="animate-float-delayed absolute right-[12%] top-6 h-60 w-60 rounded-full bg-chart-4/[0.13] blur-[75px] [animation-delay:2s]" />

      {/* Warm floating ambient motes */}
      {motes.map((m, i) => (
        <span
          key={i}
          className="animate-mote absolute rounded-full bg-primary/50 shadow-[0_0_12px_var(--primary)] dark:bg-primary/65"
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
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
