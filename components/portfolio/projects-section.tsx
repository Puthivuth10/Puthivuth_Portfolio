import { BarChart3, AudioLines, Baby, CalendarCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { LightboxImage } from './lightbox-image'
import { Reveal } from './reveal'
import { ScanLine } from 'lucide-react'

type Project = {
  title: string
  icon: LucideIcon
  image: string
  description: string
  features: string[]
}

const projects: Project[] = [
  {
    title: 'Inventory System',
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
  },
  {
    title: 'Khmer ASR System',
    icon: AudioLines,
    image: '/projects/khmer-asr.png',
    description:
      'Focuses on transforming speech into text so users can transcribe needed information from any voice and use it immediately, without writing it out one word at a time.',
    features: ['Speech-to-text', 'Khmer language support',],
  },
  {
    title: 'Smart Baby Monitoring System',
    icon: Baby,
    image: '/projects/smart-baby-monitoring.png',
    description:
      'Monitors a baby inside the cradle. Its AI detects whether the baby is sleeping or crying and when the baby cries, the system swings the cradle and plays music.',
    features: ['AI sleep/cry detection', 'Automatic cradle swing', 'Music playback'],
  },
  {
    title: 'Room Booking System',
    icon: CalendarCheck,
    image: '/projects/room-booking.png',
    description:
      'Helps customers book rooms with ease and no time conflicts, letting them book from home and select the right date and time.',
    features: ['Book from home', 'Date & time selection', 'Conflict-free scheduling'],
  },
  {
    title: 'ID Card Detection System',
    icon: ScanLine,
    image: '/projects/ID-Detection.png',
    description:
      'Helps users detect ID cards and extract information into categories, making it easier to manage and organize data.',
    features: ['ID Detection', 'Extracting information into categories',],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24">
      <Reveal>
        <SectionHeading eyebrow="Work" title="Projects" />
      </Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((project, index) => {
          const Icon = project.icon
          return (
            <Reveal
              key={project.title}
              as="article"
              delay={index * 90}
              direction="scale"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-foreground/10"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-secondary">
                <LightboxImage
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{project.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors duration-300 group-hover:border-primary/20 group-hover:bg-accent"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {title}
        </h2>
      </div>
    </div>
  )
}
