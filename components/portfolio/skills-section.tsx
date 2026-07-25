import { Database, Cpu } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionHeading } from './projects-section'
import { Reveal } from './reveal'

type Skill = {
  name: string
  logo?: string
  icon?: LucideIcon
}

const skills: Skill[] = [
  { name: 'C', logo: '/logos/c.svg' },
  { name: 'C++', logo: '/logos/cpp.svg' },
  { name: 'Python', logo: '/logos/python.svg' },
  { name: 'SQL', icon: Database },
  { name: 'Postgres', logo: '/logos/postgres.svg' },
  { name: 'Docker', logo: '/logos/docker.svg' },
  { name: 'React js', logo: '/logos/react.svg' },
  { name: 'Next js', logo: '/logos/nextjs.svg' },
  { name: 'HTML', logo: '/logos/html.svg' },
  { name: 'Ubuntu', logo: '/logos/ubuntu.svg' },
  { name: 'PowerBI', logo: '/logos/powerbi.svg' },
  { name: 'Arena', logo: '/logos/arena.png' },
  { name: 'IoT', icon: Cpu },
]

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <Reveal>
        <SectionHeading eyebrow="Toolbox" title="Skills" />
      </Reveal>
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {skills.map((skill, index) => {
          const Icon = skill.icon
          return (
            <Reveal
              key={skill.name}
              as="li"
              delay={index * 50}
              direction="scale"
              className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
            >
              <span className="flex size-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                {skill.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={skill.logo || '/placeholder.svg'}
                    alt={`${skill.name} logo`}
                    width={32}
                    height={32}
                    className="size-8 object-contain"
                  />
                ) : Icon ? (
                  <Icon className="size-7 text-primary" />
                ) : null}
              </span>
              <span className="text-sm font-medium text-foreground">{skill.name}</span>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
