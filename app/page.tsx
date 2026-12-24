import { ArrowUp } from 'lucide-react'
import { SiteNav } from '@/components/portfolio/site-nav'
import { AboutSection } from '@/components/portfolio/about-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { SkillsSection } from '@/components/portfolio/skills-section'
import { AchievementsSection } from '@/components/portfolio/achievements-section'
import { CertificatesSection } from '@/components/portfolio/certificates-section'
import { ExperiencesSection } from '@/components/portfolio/experiences-section'
import { ContactSection } from '@/components/portfolio/contact-section'
import { PageBackground } from '@/components/portfolio/page-background'
import { CursorMouse } from '@/components/portfolio/cursor-mouse'
import { Reveal } from '@/components/portfolio/reveal'

export default function Page() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-background">
      <PageBackground />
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
      <footer className="relative z-10 border-t border-border/60 bg-card/45 backdrop-blur-md">
        <Reveal>
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-7 md:px-8">
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary/80" aria-hidden />
              © {new Date().getFullYear()} Puthivuth Chhoeun. All rights reserved.
            </p>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-200 hover:border-primary/45 hover:bg-accent hover:text-accent-foreground"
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
