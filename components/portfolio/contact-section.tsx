import { Mail, Globe, Contact, Send } from 'lucide-react'
import { Reveal } from './reveal'

const contacts = [
  { label: 'Email', value: 'chhoeunputhivuth@gmail.com', href: 'mailto:chhoeunputhivuth@gmail.com', icon: Mail },
  { label: 'GitHub', value: '@puthivuth10', href: 'https://github.com/Puthivuth10', icon: Globe },
  { label: 'LinkedIn', value: 'Puthivuth Chhoeun', href: 'https://www.linkedin.com/in/puthivuth-chhoeun-786817362', icon: Contact },
  { label: 'Telegram', value: 'Puthivuth Chhoeun', href: 'https://t.me/puthivuth', icon: Send },
]

export function ContactSection() {
  return (
    <section id="contacts" className="scroll-mt-24">
      <Reveal direction="scale">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-xl shadow-foreground/5 transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/5 md:p-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Contacts</p>
          <h2 className="mt-2 max-w-lg text-balance font-serif text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Let&apos;s build something intelligent together.
          </h2>
          <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            I&apos;m always open to collaborations, research, and new opportunities. Reach out through
            any of the channels below.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {contacts.map((contact, index) => {
              const Icon = contact.icon
              return (
                <Reveal key={contact.label} delay={index * 70} direction="up">
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent hover:shadow-md"
                  >
                    <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110">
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
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
