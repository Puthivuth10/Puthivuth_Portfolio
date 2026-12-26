'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, HeartHandshake, Medal, Sparkles, Trophy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from './reveal'
import { LightboxImage } from './lightbox-image'
import { SpotlightCard } from './spotlight-card'

type AchievementFilter = 'All' | 'Competitions' | 'Honors & Service'

type Achievement = {
  title: string
  org: string
  detail: string
  image: string
  badge: string
  group: Exclude<AchievementFilter, 'All'>
  icon: LucideIcon
  badgeClass: string
  iconWrapClass: string
  glowClass: string
  champion?: boolean
  sheen?: boolean
}

const filters: AchievementFilter[] = ['All', 'Competitions', 'Honors & Service']

const achievements: Achievement[] = [
  {
    title: 'E-Gen',
    org: 'Royal University of Phnom Penh',
    detail:
      'I had participated in the E-Gen 2023 event which was organized by Ministry of Education, Youth, and Sport and achieved the 1st place in the competition.',
    image: '/achievements/E_Gen.png',
    badge: '1st Place',
    group: 'Competitions',
    icon: Trophy,
    badgeClass:
      'border-amber-500/45 bg-amber-500/18 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/18 dark:text-amber-200',
    iconWrapClass: 'bg-amber-500/15 text-amber-600 dark:bg-amber-400/18 dark:text-amber-300',
    glowClass: 'radial-gradient(circle, rgba(251, 191, 36, 0.28) 0%, transparent 68%)',
    champion: true,
    sheen: true,
  },
  {
    title: 'World Vocational Skills Competition',
    org: 'Ministry of Education, Youth, and Sport',
    detail:
      'I had participated in the World Vocational Skills Competition which was organized by Ministry of Education, Youth, and Sport and achieved 1st place in the competition.',
    image: '/achievements/World_Vocational.png',
    badge: '1st Place',
    group: 'Competitions',
    icon: Trophy,
    badgeClass:
      'border-amber-500/45 bg-amber-500/18 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/18 dark:text-amber-200',
    iconWrapClass: 'bg-amber-500/15 text-amber-600 dark:bg-amber-400/18 dark:text-amber-300',
    glowClass: 'radial-gradient(circle, rgba(251, 191, 36, 0.28) 0%, transparent 68%)',
    champion: true,
    sheen: true,
  },
  {
    title: 'Engineering Day',
    org: 'Royal University of Phnom Penh',
    detail:
      'I had joined the Engineering Day 2023 event and won the 2nd place in the competition.',
    image: '/achievements/E-Day.jpg',
    badge: '2nd Place',
    group: 'Competitions',
    icon: Medal,
    badgeClass:
      'border-slate-400/45 bg-slate-400/18 text-slate-700 dark:border-slate-300/35 dark:bg-slate-300/15 dark:text-slate-200',
    iconWrapClass: 'bg-slate-400/20 text-slate-600 dark:bg-slate-300/18 dark:text-slate-200',
    glowClass: 'radial-gradient(circle, rgba(148, 163, 184, 0.26) 0%, transparent 68%)',
    sheen: true,
  },
  {
    title: 'Data Science & Engineering (Honor Program)',
    org: 'Royal University of Phnom Penh',
    detail:
      'I had successfully passed competitive entrance exam of Techo Digital Scholarship Program of Ministry of Post and Telecommunications in 2023.',
    image: '/achievements/ScholarshipCertificate.jpg',
    badge: 'Scholarship',
    group: 'Honors & Service',
    icon: Award,
    badgeClass: 'border-primary/35 bg-primary/14 text-accent-foreground',
    iconWrapClass: 'bg-accent text-accent-foreground',
    glowClass: 'radial-gradient(circle, color-mix(in oklch, var(--primary) 24%, transparent) 0%, transparent 68%)',
  },
  {
    title: 'Voluntary Work',
    org: 'Ministry of Post and Telecommunications',
    detail: 'I was selected to be a volunteer for Digital Government Forum Event.',
    image: '/achievements/Volunteer.png',
    badge: 'Volunteer',
    group: 'Honors & Service',
    icon: HeartHandshake,
    badgeClass: 'border-chart-2/35 bg-chart-2/14 text-foreground',
    iconWrapClass: 'bg-chart-2/18 text-chart-2',
    glowClass: 'radial-gradient(circle, color-mix(in oklch, var(--chart-2) 25%, transparent) 0%, transparent 68%)',
  },
]

const highlights = [
  { label: '1st Place Wins', value: '2×', dot: 'bg-amber-500' },
  { label: '2nd Place Win', value: '1×', dot: 'bg-slate-400' },
  { label: 'Scholarship', value: '1×', dot: 'bg-primary' },
  { label: 'Volunteer', value: '1×', dot: 'bg-chart-2' },
]

export function AchievementsSection() {
  const [active, setActive] = useState<AchievementFilter>('All')

  const competitions =
    active === 'Honors & Service' ? [] : achievements.filter((a) => a.group === 'Competitions')
  const honors =
    active === 'Competitions' ? [] : achievements.filter((a) => a.group === 'Honors & Service')

  return (
    <section id="achievements" className="scroll-mt-24">
      <Reveal>
        <div className="flex flex-col gap-4 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent-foreground backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              Recognition
            </p>
            <h2 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              Achievements
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter achievements"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-border/70 bg-card/65 p-1 backdrop-blur-md"
          >
            {filters.map((filter) => {
              const isSelected = active === filter
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActive(filter)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="achievements-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-sm shadow-primary/25"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* Lively trophy summary bar */}
      <Reveal delay={60}>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {highlights.map((h, i) => (
            <div
              key={h.label}
              className="glass-rim inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/90 px-3.5 py-1.5 text-xs"
            >
              <span className="relative flex size-2 items-center justify-center" aria-hidden>
                <span
                  className={`animate-radar-ping absolute inline-flex size-full rounded-full ${h.dot}`}
                  style={{ animationDelay: `${-i * 0.45}s` }}
                />
                <span className={`relative inline-flex size-1.5 rounded-full ${h.dot}`} />
              </span>
              <span className="font-mono font-semibold text-foreground">{h.value}</span>
              <span className="text-muted-foreground">{h.label}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 space-y-6">
        {/* Competition podium row */}
        <AnimatePresence mode="popLayout">
          {competitions.length > 0 && (
            <motion.div
              key="competitions-grid"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {competitions.map((item, index) => {
                const Icon = item.icon
                const cardInner = (
                  <SpotlightCard
                    tiltStrength={5}
                    spotlightRadius={280}
                    className={`relative flex h-full flex-col bg-card/95 ${
                      item.champion
                        ? ''
                        : 'glass-rim rounded-3xl border border-border/80 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/15'
                    }`}
                  >
                    <div
                      aria-hidden
                      className="animate-aura-breathe pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full"
                      style={{
                        background: item.glowClass,
                        animationDelay: `${-index * 1.1}s`,
                      }}
                    />

                    {/* Twinkling sparkles for 1st place winners */}
                    {item.champion && (
                      <>
                        <Sparkles
                          aria-hidden
                          className="animate-twinkle pointer-events-none absolute right-3.5 top-3.5 z-20 size-4 text-amber-500 dark:text-amber-300"
                          style={{ animationDelay: `${-index * 0.9}s` }}
                        />
                        <Sparkles
                          aria-hidden
                          className="animate-twinkle pointer-events-none absolute bottom-3.5 right-4 z-20 size-3.5 text-amber-400/80"
                          style={{ animationDelay: `${-index * 1.3 - 0.7}s` }}
                        />
                      </>
                    )}

                    {/* Preview frame */}
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border/70 bg-secondary/70 p-2.5">
                      <span
                        className={`pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shadow-sm ${item.sheen ? 'badge-sheen' : ''} ${item.badgeClass}`}
                      >
                        <Icon className="size-3" />
                        {item.badge}
                      </span>

                      <LightboxImage
                        src={item.image}
                        alt={`${item.title} photo`}
                        className="size-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-106"
                      />
                    </div>

                    {/* Content */}
                    <div className="relative flex flex-1 flex-col p-5">
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex size-10 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 ${item.iconWrapClass}`}
                        >
                          <Icon className="size-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-primary">{item.org}</p>
                        </div>
                      </div>

                      <p className="mt-3.5 text-pretty text-sm leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </SpotlightCard>
                )

                return (
                  <motion.article
                    key={item.title}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="group h-full"
                  >
                    <div
                      className="animate-card-levitate h-full group-hover:[animation-play-state:paused]"
                      style={{
                        animationDuration: `${4.1 + index * 0.5}s`,
                        animationDelay: `${-index * 1.2}s`,
                      }}
                    >
                      {item.champion ? (
                        <div className="gold-glow-frame h-full shadow-lg shadow-amber-500/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-amber-500/22">
                          {cardInner}
                        </div>
                      ) : (
                        cardInner
                      )}
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scholarship & Volunteer deck */}
        <AnimatePresence mode="popLayout">
          {honors.length > 0 && (
            <motion.div
              key="honors-grid"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid gap-5 lg:grid-cols-2"
            >
              {honors.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.article
                    key={item.title}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="group h-full"
                  >
                    <div
                      className="animate-card-levitate h-full group-hover:[animation-play-state:paused]"
                      style={{
                        animationDuration: `${4.6 + index * 0.5}s`,
                        animationDelay: `${-index * 1.5 - 0.6}s`,
                      }}
                    >
                    <SpotlightCard
                      tiltStrength={3.5}
                      spotlightRadius={300}
                      className="glass-rim relative flex h-full flex-col rounded-3xl border border-border/80 bg-card/95 hover:border-primary/45 hover:shadow-2xl hover:shadow-primary/15 sm:flex-row"
                    >
                      <div
                        aria-hidden
                        className="animate-aura-breathe pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full"
                        style={{
                          background: item.glowClass,
                          animationDelay: `${-index * 1.8}s`,
                        }}
                      />

                      <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-border/70 bg-secondary/70 p-2.5 sm:aspect-auto sm:w-48 sm:border-b-0 sm:border-r">
                        <span
                          className={`badge-sheen pointer-events-none absolute left-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${item.badgeClass}`}
                        >
                          <Icon className="size-3" />
                          {item.badge}
                        </span>

                        <LightboxImage
                          src={item.image}
                          alt={`${item.title} photo`}
                          className="size-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="relative flex flex-1 flex-col justify-center p-5">
                        <div className="flex items-start gap-3">
                          <div
                            className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 ${item.iconWrapClass}`}
                          >
                            <Icon className="size-4.5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-serif text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                              {item.title}
                            </h3>
                            <p className="mt-0.5 text-xs font-medium text-primary">{item.org}</p>
                          </div>
                        </div>

                        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </SpotlightCard>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
