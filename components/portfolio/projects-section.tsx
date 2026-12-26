'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, AudioLines, Baby, CalendarCheck, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { LightboxImage } from './lightbox-image'
import { Reveal } from './reveal'
import { SpotlightCard } from './spotlight-card'

type ProjectCategory = 'All' | 'BI & Mobile' | 'Speech AI' | 'AI & IoT' | 'Web Platform'

type Project = {
  title: string
  category: Exclude<ProjectCategory, 'All'>
  icon: LucideIcon
  image: string
  description: string
  features: string[]
  glowClass: string
  barClass: string
  pillClass: string
  featured?: boolean
  visualType: 'bars' | 'wave' | 'radar' | 'pulse'
}

const categories: ProjectCategory[] = ['All', 'BI & Mobile', 'Speech AI', 'AI & IoT', 'Web Platform']

const projects: Project[] = [
  {
    title: 'Inventory System',
    category: 'BI & Mobile',
    icon: BarChart3,
    image: '/projects/inventory-system.png',
    description:
      'Designed to help owners view stock and see analysis more easily, turning raw sales data into clear, actionable insights.',
    features: [
      'Business Intelligence',
      'Adding stock',
      'Low stock alert',
      'Invoices with cash or KHQR payment',
      'Image Search',
      'Mobile App',
    ],
    glowClass: 'radial-gradient(circle, color-mix(in oklch, var(--primary) 26%, transparent) 0%, transparent 68%)',
    barClass: 'bg-primary',
    pillClass: 'border-primary/30 bg-primary/12 text-accent-foreground',
    featured: true,
    visualType: 'bars',
  },
  {
    title: 'Khmer ASR System',
    category: 'Speech AI',
    icon: AudioLines,
    image: '/projects/khmer-asr.png',
    description:
      'Focuses on transforming speech into text so users can transcribe needed information from any voice and use it immediately, without writing it out one word at a time.',
    features: ['Speech-to-text', 'Khmer language support'],
    glowClass: 'radial-gradient(circle, color-mix(in oklch, var(--chart-2) 28%, transparent) 0%, transparent 68%)',
    barClass: 'bg-chart-2',
    pillClass: 'border-chart-2/35 bg-chart-2/12 text-foreground',
    visualType: 'wave',
  },
  {
    title: 'Smart Baby Monitoring System',
    category: 'AI & IoT',
    icon: Baby,
    image: '/projects/smart-baby-monitoring.png',
    description:
      'Monitors a baby inside the cradle. Its AI detects whether the baby is sleeping or crying and when the baby cries, the system swings the cradle and plays music.',
    features: ['AI sleep/cry detection', 'Automatic cradle swing', 'Music playback'],
    glowClass: 'radial-gradient(circle, color-mix(in oklch, var(--chart-3) 28%, transparent) 0%, transparent 68%)',
    barClass: 'bg-chart-3',
    pillClass: 'border-chart-3/35 bg-chart-3/12 text-foreground',
    visualType: 'radar',
  },
  {
    title: 'Room Booking System',
    category: 'Web Platform',
    icon: CalendarCheck,
    image: '/projects/room-booking.png',
    description:
      'Helps customers book rooms with ease and no time conflicts, letting them book from home and select the right date and time.',
    features: ['Book from home', 'Date & time selection', 'Conflict-free scheduling'],
    glowClass: 'radial-gradient(circle, color-mix(in oklch, var(--chart-5) 26%, transparent) 0%, transparent 68%)',
    barClass: 'bg-chart-5',
    pillClass: 'border-chart-5/35 bg-chart-5/12 text-foreground',
    visualType: 'pulse',
  },
]

function LiveIndicator({ type, barClass }: { type: Project['visualType']; barClass: string }) {
  if (type === 'bars') {
    return (
      <span aria-hidden className="inline-flex h-3 items-end gap-[2px]">
        <span className={`animate-eq-bar h-3 w-[3px] rounded-full ${barClass}`} style={{ animationDelay: '0s' }} />
        <span className={`animate-eq-bar h-2 w-[3px] rounded-full ${barClass}`} style={{ animationDelay: '-0.3s' }} />
        <span className={`animate-eq-bar h-3 w-[3px] rounded-full ${barClass}`} style={{ animationDelay: '-0.6s' }} />
        <span className={`animate-eq-bar h-2.5 w-[3px] rounded-full ${barClass}`} style={{ animationDelay: '-0.9s' }} />
      </span>
    )
  }

  if (type === 'wave') {
    return (
      <span aria-hidden className="inline-flex h-3 items-center gap-[2px]">
        {[0, -0.25, -0.5, -0.75, -1].map((d, idx) => (
          <span
            key={idx}
            className={`animate-eq-bar h-3 w-[2.5px] rounded-full ${barClass}`}
            style={{
              animationDelay: `${d}s`,
              animationDuration: '0.95s',
              transformOrigin: 'center',
            }}
          />
        ))}
      </span>
    )
  }

  return (
    <span aria-hidden className="relative flex size-2.5 items-center justify-center">
      <span className={`animate-radar-ping absolute inline-flex size-full rounded-full ${barClass}`} />
      <span className={`relative inline-flex size-1.5 rounded-full ${barClass}`} />
    </span>
  )
}

export function ProjectsSection() {
  const [active, setActive] = useState<ProjectCategory>('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)
  const showFeaturedLayout = active === 'All' && filtered.length === 4
  const featured = showFeaturedLayout ? filtered[0] : null
  const gridItems = showFeaturedLayout ? filtered.slice(1) : filtered

  return (
    <section id="projects" className="scroll-mt-24">
      <Reveal>
        <div className="flex flex-col gap-4 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent-foreground backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              Work
            </p>
            <h2 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              Projects
            </h2>
          </div>

          {/* Interactive animated filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-border/70 bg-card/65 p-1 backdrop-blur-md"
          >
            {categories.map((cat) => {
              const isSelected = active === cat
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActive(cat)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-sm shadow-primary/25"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      <div className="mt-8 space-y-6">
        <AnimatePresence mode="popLayout">
          {/* Featured hero project card */}
          {featured && (() => {
            const FeaturedIcon = featured.icon
            return (
              <motion.article
                key={featured.title}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <div className="animate-card-levitate border-glow-frame shadow-xl shadow-foreground/8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/22 group-hover:[animation-play-state:paused]">
                  <SpotlightCard
                    tiltStrength={2.2}
                    spotlightRadius={400}
                    className="relative grid bg-card/95 md:grid-cols-12"
                  >
                    <div
                      aria-hidden
                      className="animate-aura-breathe pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full"
                      style={{ background: featured.glowClass }}
                    />
                    <div
                      aria-hidden
                      className="animate-aura-breathe pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full [animation-delay:-2.2s]"
                      style={{
                        background:
                          'radial-gradient(circle, color-mix(in oklch, var(--chart-2) 20%, transparent) 0%, transparent 68%)',
                      }}
                    />

                    {/* Image showcase */}
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border/70 bg-secondary md:col-span-7 md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-r">
                      <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 flex items-center gap-2">
                        <span className="rounded-full border border-white/25 bg-black/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                          01
                        </span>
                        <span className="badge-sheen inline-flex items-center gap-1 rounded-full border border-white/25 bg-primary/95 px-2.5 py-0.5 text-[11px] font-medium text-primary-foreground shadow-sm">
                          <Sparkles className="size-3" />
                          Featured
                        </span>
                      </div>

                      <LightboxImage
                        src={featured.image}
                        alt={`${featured.title} preview`}
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                      />

                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-85"
                      />
                    </div>

                    {/* Details */}
                    <div className="relative flex flex-col justify-center p-5 sm:p-7 md:col-span-5 md:p-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-sm transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                          <FeaturedIcon className="size-5" />
                        </div>
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ${featured.pillClass}`}
                        >
                          <LiveIndicator type={featured.visualType} barClass={featured.barClass} />
                          {featured.category}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                        {featured.title}
                      </h3>
                      <p className="mt-2.5 text-pretty text-sm leading-relaxed text-muted-foreground">
                        {featured.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {featured.features.map((feature, fi) => (
                          <li
                            key={feature}
                            className="rounded-full border border-border/80 bg-background/85 px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/35 group-hover:bg-accent/80"
                            style={{ transitionDelay: `${fi * 35}ms` }}
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </div>
              </motion.article>
            )
          })()}
        </AnimatePresence>

        {/* Secondary lively bento grid */}
        <motion.div
          layout
          className={`grid gap-5 ${
            gridItems.length === 1
              ? 'max-w-xl'
              : gridItems.length === 2
                ? 'sm:grid-cols-2'
                : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {gridItems.map((project, index) => {
              const Icon = project.icon
              const num = String(projects.findIndex((p) => p.title === project.title) + 1).padStart(
                2,
                '0',
              )
              return (
                <motion.article
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group h-full"
                >
                  <div
                    className="animate-card-levitate h-full group-hover:[animation-play-state:paused]"
                    style={{
                      animationDuration: `${4.3 + (index % 3) * 0.55}s`,
                      animationDelay: `${-index * 1.4}s`,
                    }}
                  >
                  <SpotlightCard
                    tiltStrength={5.5}
                    spotlightRadius={280}
                    className="glass-rim relative flex h-full flex-col rounded-3xl border border-border/80 bg-card/95 hover:border-primary/45 hover:shadow-2xl hover:shadow-primary/18"
                  >
                    <div
                      aria-hidden
                      className="animate-aura-breathe pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full"
                      style={{
                        background: project.glowClass,
                        animationDelay: `${-index * 1.3}s`,
                      }}
                    />

                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border/70 bg-secondary">
                      <span
                        aria-hidden
                        className="pointer-events-none absolute left-3 top-3 z-20 rounded-full border border-white/25 bg-black/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white"
                      >
                        {num}
                      </span>
                      <LightboxImage
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-80"
                      />
                    </div>

                    <div className="relative flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-sm transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="size-4.5" />
                        </div>
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${project.pillClass}`}
                        >
                          <LiveIndicator type={project.visualType} barClass={project.barClass} />
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {project.features.map((feature, fi) => (
                          <li
                            key={feature}
                            className="rounded-full border border-border/80 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-secondary-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/30 group-hover:bg-accent/75"
                            style={{ transitionDelay: `${fi * 35}ms` }}
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-border/70 pb-4">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent-foreground backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden />
          {eyebrow}
        </p>
        <h2 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {title}
        </h2>
      </div>
      <span
        aria-hidden
        className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-r from-primary/60 to-transparent sm:block"
      />
    </div>
  )
}
