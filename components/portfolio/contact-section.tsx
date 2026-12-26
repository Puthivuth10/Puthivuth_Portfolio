import { ArrowUpRight, Mail, Globe, Contact, Send } from 'lucide-react'
import { Reveal } from './reveal'
import { SpotlightCard } from './spotlight-card'

const contacts = [
  {
    label: 'Email',
    value: 'chhoeunputhivuth@gmail.com',
    href: 'mailto:chhoeunputhivuth@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: '@puthivuth10',
    href: 'https://github.com/Puthivuth10',
    icon: Globe,
  },
  {
    label: 'LinkedIn',
    value: 'Puthivuth Chhoeun',
    href: 'https://www.linkedin.com/in/puthivuth-chhoeun-786817362',
    icon: Contact,
  },
  {
    label: 'Telegram',
    value: 'Puthivuth Chhoeun',
    href: 'https://t.me/puthivuth',
    icon: Send,
  },
]

export function ContactSection() {
  return (
    <section id="contacts" className="scroll-mt-24">
      <Reveal direction="scale">
        <div className="border-glow-frame shadow-xl shadow-foreground/5">
          <div className="relative overflow-hidden bg-card/95 p-6 sm:p-8 md:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in oklch, var(--primary) 16%, transparent) 0%, transparent 68%)',
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in oklch, var(--chart-2) 16%, transparent) 0%, transparent 68%)',
              }}
            />

            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent-foreground">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                Contacts
              </p>
              <h2 className="animate-shimmer-text mt-3 max-w-lg text-balance font-serif text-2xl font-semibold tracking-tight md:text-3xl">
                Let&apos;s build something intelligent together.
              </h2>
              <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground">
                I&apos;m always open to collaborations, research, and new opportunities. Reach out
                through any of the channels below.
              </p>

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {contacts.map((contact, index) => {
                  const Icon = contact.icon
                  return (
                    <Reveal key={contact.label} delay={index * 70} direction="up">
                      <SpotlightCard
                        tiltStrength={4}
                        className="glass-rim rounded-2xl border border-border/80 bg-background/95 hover:border-primary/45 hover:shadow-lg hover:shadow-primary/12"
                      >
                        <a
                          href={contact.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center justify-between gap-3 p-4"
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                              <Icon className="size-5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                {contact.label}
                              </span>
                              <span className="block truncate text-sm font-medium text-foreground">
                                {contact.value}
                              </span>
                            </span>
                          </div>
                          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </a>
                      </SpotlightCard>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
