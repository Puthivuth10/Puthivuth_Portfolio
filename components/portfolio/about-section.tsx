import { GraduationCap, Languages, Snowflake } from 'lucide-react'
import { Reveal } from './reveal'
import { PersonalityBox } from './personality-box'
import { FeedbackBox } from './feedback-box'

function SantaHat() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="animate-santa-hat pointer-events-none ml-1 inline-block h-11 w-12 shrink-0 drop-shadow-[0_6px_12px_rgba(165,28,28,0.28)] sm:h-14 sm:w-16 md:h-16 md:w-[4.5rem]"
    >
      {/* Back curved crimson fold */}
      <path
        d="M11 37 C14 14, 34 3, 52 17 C55 20, 56 26, 54 32 C49 27, 41 25, 36 33 Z"
        fill="#B91C1C"
      />
      {/* Main velvet crimson body */}
      <path
        d="M9 38 C11 15, 29 5, 45 14 C50 17, 53 23, 54 31 C45 20, 34 22, 30 37 Z"
        fill="#DC2626"
      />
      {/* Soft top highlight */}
      <path
        d="M15 33 C17 18, 28 11, 39 14 C31 15, 22 22, 19 33 Z"
        fill="#F87171"
        opacity="0.45"
      />
      {/* Fluffy white fur brim */}
      <rect x="6" y="34" width="38" height="12" rx="6" fill="#FFFFFF" />
      <circle cx="11" cy="40" r="6" fill="#FFF7F7" />
      <circle cx="20" cy="41" r="6.5" fill="#FFFFFF" />
      <circle cx="30" cy="41" r="6.5" fill="#FFFFFF" />
      <circle cx="39" cy="40" r="6" fill="#FFF5F5" />
      <rect x="7" y="42" width="36" height="4" rx="2" fill="#E9DADA" opacity="0.55" />
      {/* Fluffy white pom-pom */}
      <circle cx="54" cy="34" r="6.8" fill="#FFFFFF" />
      <circle cx="55.5" cy="32.5" r="2.5" fill="#FFF8F8" />
    </svg>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28">
      <Reveal immediate delay={0}>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="animate-greeting-float inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/80 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent-foreground shadow-sm backdrop-blur-md hover:[animation-play-state:paused] sm:text-xs">
            <Snowflake className="size-3.5 text-primary" aria-hidden />
            Greeting Dear Viewer!
          </span>
          <span className="badge-sheen inline-flex items-center gap-1.5 rounded-full border border-chart-2/35 bg-chart-2/12 px-3 py-1 text-[11px] font-medium text-foreground shadow-sm backdrop-blur-md">
            <span aria-hidden>🎄</span>
            Merry Christmas!
          </span>
        </div>
      </Reveal>

      <Reveal immediate delay={120} direction="up">
        <div className="animate-name-float relative mt-4 inline-flex items-center pr-2 hover:[animation-play-state:paused] sm:mt-5">
          <h1 className="animate-shimmer-text text-pretty font-serif text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Puthivuth Chhoeun
          </h1>
          <SantaHat />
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
