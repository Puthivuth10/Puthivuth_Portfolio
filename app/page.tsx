import { ArrowUp, Snowflake } from 'lucide-react'
import { SiteNav } from '@/components/portfolio/site-nav'
import { AboutSection } from '@/components/portfolio/about-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { SkillsSection } from '@/components/portfolio/skills-section'
import { AchievementsSection } from '@/components/portfolio/achievements-section'
import { CertificatesSection } from '@/components/portfolio/certificates-section'
import { ExperiencesSection } from '@/components/portfolio/experiences-section'
import { ContactSection } from '@/components/portfolio/contact-section'
import { PageBackground } from '@/components/portfolio/page-background'
import { SnowfallCanvas, WinterScenery } from '@/components/portfolio/christmas-effects'
import { CursorMouse } from '@/components/portfolio/cursor-mouse'
import { Reveal } from '@/components/portfolio/reveal'

export default function Page() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-transparent">
      <PageBackground />
      <WinterScenery />
      <SnowfallCanvas />
      <CursorMouse />
      <SiteNav />
      <main className="relative z-10 mx-auto max-w-5xl px-4 sm:px-5 md:px-8">
        <div className="space-y-16 pb-16 pt-6 sm:space-y-20 sm:pt-8 md:space-y-24 md:pb-24 md:pt-10">
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <AchievementsSection />
          <CertificatesSection />
          <ExperiencesSection />
          <ContactSection />
        </div>
      </main>
      <footer className="relative z-10 border-t border-border/60 bg-card/50 backdrop-blur-md">
        <Reveal>
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-7 md:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Snowflake className="size-3.5 text-primary" aria-hidden />
                © {new Date().getFullYear()} Puthivuth Chhoeun. All rights reserved.
              </span>
              <span className="text-border" aria-hidden>·</span>
              <span className="text-xs font-medium text-primary">
                Warm Wishes &amp; Merry Christmas 🎄
              </span>
            </div>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-accent/60 px-3.5 py-1.5 text-xs font-medium text-accent-foreground transition-all duration-200 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
            >
              Back to top
              <ArrowUp className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </footer>
    </div>
  )
}
