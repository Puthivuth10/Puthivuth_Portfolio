import type { CSSProperties } from 'react'
import { Database, Cpu } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionHeading } from './projects-section'
import { Reveal } from './reveal'
import { SnowCap } from './christmas-effects'

type SkillSize = 'sm' | 'md' | 'lg'

type Skill = {
  name: string
  logo?: string
  icon?: LucideIcon
  offsetX: number
  offsetY: number
  rot: number
  size: SkillSize
  floatX: number
  floatY: number
  floatRot: number
  duration: number
  delay: number
}

const skills: Skill[] = [
  {
    name: 'HTML',
    logo: '/logos/html.svg',
    offsetX: -6,
    offsetY: 8,
    rot: -8,
    size: 'sm',
    floatX: -4,
    floatY: -8,
    floatRot: -3.5,
    duration: 5.5,
    delay: -0.9,
  },
  {
    name: 'React js',
    logo: '/logos/react.svg',
    offsetX: 4,
    offsetY: -10,
    rot: 6,
    size: 'md',
    floatX: -6,
    floatY: -9,
    floatRot: -3,
    duration: 6.4,
    delay: -2.8,
  },
  {
    name: 'Microsoft Fabric',
    logo: '/logos/microsoft-fabric.svg',
    offsetX: -2,
    offsetY: 6,
    rot: -4,
    size: 'lg',
    floatX: 5,
    floatY: -8,
    floatRot: 2.5,
    duration: 7.5,
    delay: -0.4,
  },
  {
    name: 'n8n',
    logo: '/logos/n8n.svg',
    offsetX: 8,
    offsetY: -8,
    rot: 9,
    size: 'md',
    floatX: -5,
    floatY: -10,
    floatRot: -4,
    duration: 6.0,
    delay: -1.7,
  },
  {
    name: 'C',
    logo: '/logos/c.svg',
    offsetX: -8,
    offsetY: -6,
    rot: -9,
    size: 'sm',
    floatX: 4,
    floatY: -7,
    floatRot: 3.5,
    duration: 5.8,
    delay: -3.4,
  },
  {
    name: 'Machine Learning',
    logo: '/logos/machine-learning.png',
    offsetX: 2,
    offsetY: 9,
    rot: 4,
    size: 'lg',
    floatX: -6,
    floatY: -9,
    floatRot: -2.5,
    duration: 7.8,
    delay: -3.1,
  },
  {
    name: 'Python',
    logo: '/logos/python.svg',
    offsetX: -4,
    offsetY: -8,
    rot: -5,
    size: 'lg',
    floatX: 5,
    floatY: -10,
    floatRot: 3,
    duration: 7.2,
    delay: -1.2,
  },
  {
    name: 'IoT',
    icon: Cpu,
    offsetX: 6,
    offsetY: 10,
    rot: 8,
    size: 'sm',
    floatX: 5,
    floatY: -8,
    floatRot: -3.5,
    duration: 5.9,
    delay: -2.9,
  },
  {
    name: 'Next js',
    logo: '/logos/nextjs.svg',
    offsetX: -6,
    offsetY: 6,
    rot: -6,
    size: 'md',
    floatX: 6,
    floatY: -9,
    floatRot: 3.5,
    duration: 6.8,
    delay: -0.6,
  },
  {
    name: 'SQL',
    icon: Database,
    offsetX: 4,
    offsetY: -9,
    rot: 7,
    size: 'sm',
    floatX: 5,
    floatY: -9,
    floatRot: 3,
    duration: 6.1,
    delay: -1.9,
  },
  {
    name: 'Data Analytics',
    logo: '/logos/data-analytics.png',
    offsetX: -2,
    offsetY: 8,
    rot: -5,
    size: 'md',
    floatX: 6,
    floatY: -9,
    floatRot: 3,
    duration: 6.7,
    delay: -4.2,
  },
  {
    name: 'Docker',
    logo: '/logos/docker.svg',
    offsetX: 6,
    offsetY: -6,
    rot: 6,
    size: 'md',
    floatX: 6,
    floatY: -7,
    floatRot: 3,
    duration: 6.6,
    delay: -2.2,
  },
  {
    name: 'Arena',
    logo: '/logos/arena.png',
    offsetX: -8,
    offsetY: -10,
    rot: -7,
    size: 'sm',
    floatX: -4,
    floatY: -10,
    floatRot: 3.5,
    duration: 6.2,
    delay: -1.5,
  },
  {
    name: 'Postgres',
    logo: '/logos/postgres.svg',
    offsetX: 2,
    offsetY: 7,
    rot: 5,
    size: 'md',
    floatX: -6,
    floatY: -8,
    floatRot: -3,
    duration: 7.0,
    delay: -5.0,
  },
  {
    name: 'Data Warehousing(ETL)',
    logo: '/logos/data-warehouse.png',
    offsetX: -4,
    offsetY: -7,
    rot: -3,
    size: 'md',
    floatX: -5,
    floatY: -8,
    floatRot: -2.5,
    duration: 8.1,
    delay: -2.3,
  },
  {
    name: 'C++',
    logo: '/logos/cpp.svg',
    offsetX: 6,
    offsetY: 8,
    rot: 7,
    size: 'md',
    floatX: -5,
    floatY: -8,
    floatRot: -2.5,
    duration: 7.6,
    delay: -4.1,
  },
  {
    name: 'PowerBI',
    logo: '/logos/powerbi.svg',
    offsetX: -6,
    offsetY: -6,
    rot: -6,
    size: 'md',
    floatX: 6,
    floatY: -7,
    floatRot: -3,
    duration: 7.4,
    delay: -4.5,
  },
  {
    name: 'Ubuntu',
    logo: '/logos/ubuntu.svg',
    offsetX: 6,
    offsetY: 6,
    rot: 8,
    size: 'sm',
    floatX: -5,
    floatY: -8,
    floatRot: 2.5,
    duration: 6.9,
    delay: -3.7,
  },
]

const sizeStyles: Record<
  SkillSize,
  { card: string; iconWrap: string; img: string; lucide: string; label: string }
> = {
  sm: {
    card: 'gap-2 px-3 py-2 rounded-xl',
    iconWrap: 'size-6',
    img: 'size-5',
    lucide: 'size-4',
    label: 'text-xs sm:text-sm',
  },
  md: {
    card: 'gap-2.5 px-3.5 py-2.5 rounded-2xl',
    iconWrap: 'size-7',
    img: 'size-6',
    lucide: 'size-5',
    label: 'text-sm',
  },
  lg: {
    card: 'gap-3 px-4 py-3 rounded-2xl',
    iconWrap: 'size-9',
    img: 'size-8',
    lucide: 'size-6',
    label: 'text-sm sm:text-base font-semibold',
  },
}

const floatVariants = ['animate-skill-float', 'animate-skill-orbit', 'animate-skill-bob'] as const

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 overflow-x-clip">
      <Reveal>
        <SectionHeading eyebrow="Toolbox" title="Skills" />
      </Reveal>

      <Reveal delay={60}>
        <div className="relative mt-8">
          <SnowCap className="absolute -top-2.5 left-4 right-4 z-20 w-[calc(100%-2rem)]" />
          <div className="glass-rim overflow-hidden rounded-3xl border border-border/80 bg-card/80 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-border/60 bg-background/35 px-5 py-3 sm:px-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-xs">
              <span className="size-1.5 rounded-full bg-primary/80" aria-hidden />
              Tech Stack
            </span>
            <span className="font-mono text-[11px] text-muted-foreground/80">
              {skills.length} tools
            </span>
          </div>

          <ul className="pinboard-surface relative flex w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-3 px-3 py-8 sm:gap-x-3.5 sm:gap-y-4 sm:px-6 sm:py-10">
        {skills.map((skill, index) => {
          const Icon = skill.icon
          const styles = sizeStyles[skill.size]
          const floatClass = floatVariants[index % floatVariants.length]

          const posStyle = {
            '--soff-x': `${skill.offsetX}px`,
            '--soff-y': `${skill.offsetY}px`,
          } as CSSProperties

          const floatStyle = {
            '--sfloat-x': `${skill.floatX * 2}px`,
            '--sfloat-y': `${skill.floatY * 2}px`,
            '--sfloat-rot': `${skill.floatRot * 1.9}deg`,
            animationDuration: `${Math.max(3.2, skill.duration * 0.62)}s`,
            animationDelay: `${skill.delay}s`,
          } as CSSProperties

          const cardStyle = {
            '--srot': `${skill.rot}deg`,
          } as CSSProperties

          return (
            <li
              key={skill.name}
              style={posStyle}
              className="group relative [transform:translate(var(--soff-x),var(--soff-y))] hover:z-30 focus-within:z-30"
            >
              <Reveal delay={index * 45} direction="scale">
                <div
                  style={floatStyle}
                  className={`${floatClass} group-hover:[animation-play-state:paused]`}
                >
                  <div
                    style={cardStyle}
                    className={`glass-rim flex items-center border border-border/80 bg-card/90 backdrop-blur-md transition-all duration-300 ease-out [transform:rotate(var(--srot))] group-hover:border-primary/45 group-hover:bg-card group-hover:shadow-xl group-hover:shadow-primary/20 group-hover:[transform:rotate(0deg)_scale(1.1)] ${styles.card}`}
                  >
                    <span
                      className={`flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 ${styles.iconWrap}`}
                    >
                      {skill.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={skill.logo || '/placeholder.svg'}
                          alt={`${skill.name} logo`}
                          width={32}
                          height={32}
                          className={`object-contain ${styles.img}`}
                        />
                      ) : Icon ? (
                        <Icon className={`text-primary ${styles.lucide}`} />
                      ) : null}
                    </span>
                    <span className={`whitespace-nowrap font-medium text-foreground ${styles.label}`}>
                      {skill.name}
                    </span>
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
          </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
