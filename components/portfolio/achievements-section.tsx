import { Trophy } from 'lucide-react'
import { SectionHeading } from './projects-section'
import { LightboxImage } from './lightbox-image'
import { Reveal } from './reveal'

const achievements = [
  {
    title: 'Data Science & Engineering (Honor Program)',
    org: 'Royal University of Phnom Penh',
    detail:
      'I had successfully passed competitive entrance exam of Techo Digital Scholarship Program of Ministry of Post and Telecommunications in 2023.',
    image: '/achievements/ScholarshipCertificate.jpg',
  },
  {
    title: 'Engineering Day',
    org: 'Royal University of Phnom Penh',
    detail:
      'I had joined the Engineering Day 2023 event and won the 2nd place in the competition.',
    image: '/achievements/E-Day.jpg',
  },
  {
    title: 'E-Gen',
    org: 'Royal University of Phnom Penh',
    detail:
      'I had participated in the E-Gen 2023 event which was organized by Ministry of Education, Youth, and Sport and achieved the 1st place in the competition.',
    image: '/achievements/E_Gen.png',
  },
  {
    title: 'World Vocational Skills Competition',
    org: 'Ministry of Education, Youth, and Sport',
    detail:
      'I had participated in the World Vocational Skills Competition which was organized by Ministry of Education, Youth, and Sport and achieved 1st place in the competition.',
    image: '/achievements/World_Vocational.png',
  },
  {
    title: 'Voluntary Work',
    org: 'Ministry of Post and Telecommunications',
    detail:
      'I was selected to be a volunteer for Digital Government Forum Event.',
    image: '/achievements/Volunteer.png',
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="scroll-mt-24">

      <Reveal>
        <SectionHeading eyebrow="Recognition" title="Achievements" />
      </Reveal>


      <ul className="mt-8 space-y-4">

        {achievements.map((item, index) => (

          <Reveal
            key={index}
            as="li"
            delay={index * 80}
            direction="left"
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-foreground/5 sm:flex-row"
          >

            {/* Image */}
            <div
              className="
                relative
                aspect-[16/9]
                shrink-0
                overflow-hidden
                border-b
                border-border
                bg-secondary
                p-2
                sm:h-40
                sm:w-56
                sm:border-b-0
                sm:border-r
              "
            >
              <LightboxImage
                src={item.image}
                alt={`${item.title} photo`}
                className="
                  size-full
                  object-contain
                  transition-transform
                  duration-500
                  hover:scale-105
                "
              />
            </div>


            {/* Content */}
            <div className="flex gap-4 p-5">

              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Trophy className="size-5" />
              </div>


              {/* Added spacing here */}
              <div className="space-y-2.5">

                <h3 className="font-semibold text-foreground">
                  {item.title}
                </h3>


                <p className="text-sm font-medium text-primary">
                  {item.org}
                </p>


                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>

              </div>

            </div>


          </Reveal>

        ))}

      </ul>

    </section>
  )
}