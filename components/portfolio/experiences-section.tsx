import { Briefcase } from 'lucide-react'
import { SectionHeading } from './projects-section'
import { Reveal } from './reveal'
import { SpotlightCard } from './spotlight-card'

const experiences = [
  {
    role: 'Computer Teacher',
    org: 'Microsoft Office Instructor',
    period: '2017 — 2021',
    detail:
      'Taught Microsoft Office applications including Word, Excel, PowerPoint, and essential computer skills to students.',
  },
  {
    role: 'Ready to explore new experience',
    org: 'Open to opportunities',
    period: 'Upcoming',
    detail:
      'Excited to take on new roles in data science, engineering, and technology where I can learn, build, and grow.',
  },
]

export function ExperiencesSection() {
  return (
    <section id="experiences" className="scroll-mt-24">
      <Reveal>
        <SectionHeading eyebrow="Journey" title="Experiences" />
      </Reveal>
      <ol className="relative mt-8 space-y-5 pl-7 before:absolute before:bottom-3 before:left-0 before:top-3 before:w-[2px] before:rounded-full before:bg-gradient-to-b before:from-primary/65 before:via-primary/30 before:to-transparent sm:space-y-6 sm:pl-8">
        {experiences.map((item, index) => (
          <Reveal key={index} as="li" delay={index * 120} direction="right" className="group relative">
            <span
              className="animate-pulse-dot absolute -left-[2.12rem] top-6 size-3.5 rounded-full border-2 border-background bg-primary sm:-left-[2.37rem]"
              style={{ animationDelay: `${-index * 1.1}s` }}
            />
            <SpotlightCard
              tiltStrength={2.2}
              className="glass-rim rounded-3xl border border-border/80 bg-card/85 p-5 backdrop-blur-md hover:border-primary/40 hover:shadow-xl hover:shadow-primary/12 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Briefcase className="size-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-primary">{item.org}</p>
                  </div>
                </div>
                <span className="rounded-full border border-border/70 bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  {item.period}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:pl-12">
                {item.detail}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
