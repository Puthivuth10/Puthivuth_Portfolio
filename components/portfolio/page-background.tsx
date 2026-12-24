import type { CSSProperties } from 'react'

const stars = [
  { left: '7%', top: '12%', size: 2.5, delay: -0.4 },
  { left: '16%', top: '24%', size: 2, delay: -1.8 },
  { left: '24%', top: '8%', size: 3, delay: -2.6 },
  { left: '35%', top: '19%', size: 2, delay: -0.9 },
  { left: '48%', top: '10%', size: 2.5, delay: -2.1 },
  { left: '61%', top: '17%', size: 3, delay: -1.3 },
  { left: '72%', top: '9%', size: 2, delay: -3.0 },
  { left: '84%', top: '21%', size: 2.5, delay: -0.7 },
  { left: '91%', top: '13%', size: 3, delay: -2.4 },
  { left: '42%', top: '28%', size: 2, delay: -1.5 },
  { left: '77%', top: '31%', size: 2.5, delay: -2.9 },
  { left: '12%', top: '36%', size: 2, delay: -1.1 },
]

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
      {/* Winter twilight-blush gradient (light) / velvety Christmas crimson-night sky (dark) */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background:
            'linear-gradient(180deg, oklch(0.92 0.032 16) 0%, oklch(0.945 0.02 28) 46%, oklch(0.968 0.012 210) 100%)',
        }}
      />
      <div
        className="hidden absolute inset-0 dark:block"
        style={{
          background:
            'linear-gradient(180deg, oklch(0.115 0.035 16) 0%, oklch(0.145 0.028 20) 50%, oklch(0.17 0.025 165) 100%)',
        }}
      />

      {/* Twinkling winter stars across the upper sky */}
      {stars.map((s, i) => (
        <span
          key={i}
          className="animate-twinkle absolute rounded-full bg-amber-400/75 shadow-[0_0_8px_rgba(251,191,36,0.7)] dark:bg-amber-200 dark:shadow-[0_0_10px_rgba(254,243,199,0.9)]"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${2.4 + (i % 4) * 0.45}s`,
          }}
        />
      ))}

      {/* Subtle festive dot lattice */}
      <div
        className="absolute inset-0 opacity-[0.26] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(color-mix(in oklch, var(--primary) 30%, transparent) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 35%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, black 30%, transparent 100%)',
        }}
      />

      {/* Cozy Christmas cranberry-red, evergreen pine & warm gold ambient glow orbs */}
      <div className="animate-float absolute -left-32 top-8 h-[34rem] w-[34rem] rounded-full bg-primary/[0.22] blur-[100px] dark:bg-primary/[0.24]" />
      <div className="animate-float-delayed absolute -right-24 top-[34%] h-[28rem] w-[28rem] rounded-full bg-chart-2/[0.16] blur-[95px] dark:bg-chart-2/[0.18]" />
      <div className="animate-float absolute bottom-8 left-[22%] h-[30rem] w-[30rem] rounded-full bg-chart-5/[0.16] blur-[105px] [animation-delay:4s] dark:bg-chart-5/[0.19]" />
      <div className="animate-float-delayed absolute right-[12%] top-6 h-64 w-64 rounded-full bg-chart-4/[0.2] blur-[80px] [animation-delay:2s]" />

      {/* Warm golden hearth-ember motes */}
      {motes.map((m, i) => (
        <span
          key={i}
          className="animate-mote absolute rounded-full bg-chart-4/80 shadow-[0_0_12px_var(--chart-4)]"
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
    </div>
  )
}
