import { GraduationCap, Languages } from 'lucide-react'
import { Reveal } from './reveal'
import { PersonalityBox } from './personality-box'
import { FeedbackBox } from './feedback-box'

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28">
      <Reveal immediate delay={0}>
        <span className="animate-greeting-float inline-flex items-center gap-2 rounded-full border border-primary/25 bg-accent/75 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent-foreground shadow-sm backdrop-blur-md hover:[animation-play-state:paused] sm:text-xs">
          <span className="animate-pulse-dot size-1.5 rounded-full bg-primary" aria-hidden />
          Greeting Dear Viewer!
        </span>
      </Reveal>

      <Reveal immediate delay={120} direction="up">
        <div className="animate-name-float inline-block hover:[animation-play-state:paused]">
          <h1 className="animate-shimmer-text mt-4 text-pretty font-serif text-4xl font-semibold leading-[1.05] tracking-tight sm:mt-5 sm:text-5xl md:text-6xl">
            Puthivuth Chhoeun
          </h1>
        </div>
      </Reveal>

      <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
        <Reveal immediate delay={220} as="span" className="inline-flex">
          <span className="glass-rim inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/85 px-3.5 py-2 text-xs text-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card sm:px-4 sm:text-sm">
            <GraduationCap className="size-4 shrink-0 text-primary" />
            Royal University of Phnom Penh
          </span>
        </Reveal>

        <Reveal immediate delay={300} as="span" className="inline-flex">
          <span className="glass-rim inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/85 px-3.5 py-2 text-xs text-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card sm:px-4 sm:text-sm">
            <Languages className="size-4 shrink-0 text-primary" />
            Institute of Foreign Languages
          </span>
        </Reveal>
      </div>

      <Reveal immediate delay={400} direction="scale">
        <PersonalityBox />
      </Reveal>

      <Reveal immediate delay={500} direction="up">
        <FeedbackBox />
      </Reveal>
    </section>
  )
}
