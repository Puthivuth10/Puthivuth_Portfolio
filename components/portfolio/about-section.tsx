import { GraduationCap, Languages } from 'lucide-react'
import { Reveal } from './reveal'
import { TypingText } from './typing-text'

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28">

      <Reveal immediate delay={0}>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
          <TypingText
            texts={[
              "Hello, I'm",
            ]}
            speed={120}
            deleteSpeed={70}
            delay={1500}
          />
        </p>
      </Reveal>


      <Reveal immediate delay={120} direction="up">
        <h1 className="mt-4 text-pretty font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Puthivuth Chhoeun
        </h1>
      </Reveal>



      <div className="mt-8 flex flex-wrap gap-3">

        <Reveal immediate delay={220} as="span" className="inline-flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
            <GraduationCap className="size-4 text-primary" />
            Royal University of Phnom Penh
          </span>
        </Reveal>


        <Reveal immediate delay={300} as="span" className="inline-flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
            <Languages className="size-4 text-primary" />
            Institute of Foreign Languages
          </span>
        </Reveal>

      </div>




      <Reveal immediate delay={400} direction="scale">

        <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-xl shadow-foreground/5 transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/5 md:p-8">


          <div className="space-y-5 text-pretty text-justify leading-relaxed tracking-wide text-foreground/90">


            <p>
              I am a Data Science &amp; Engineering student (Honor Program) at
              Royal University of Phnom Penh, and an English Department student
              at Institute of Foreign Languages. I am passionate about exploring
              Machine Learning, Deep Learning, Data Analytics, building
              intelligent and automation systems, developing IoT solutions,
              exploring cloud servers, and more.
            </p>



            <p>
              I am enrolled in the Department of English because it helps me
              deliver my speeches in a more professional way, making my
              communication more effective.
            </p>


          </div>


        </div>

      </Reveal>


    </section>
  )
}