import { SectionHeading } from './projects-section'
import { Reveal } from './reveal'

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
      <ol className="mt-8 space-y-6 border-l border-border pl-6">
        {experiences.map((item, index) => (
          <Reveal key={index} as="li" delay={index * 120} direction="right" className="relative">
            <span className="animate-pulse-dot absolute -left-[1.7rem] top-1.5 size-3 rounded-full border-2 border-background bg-primary" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="font-semibold text-foreground">{item.role}</h3>
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {item.period}
              </span>
            </div>
            <p className="text-sm font-medium text-primary">{item.org}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
