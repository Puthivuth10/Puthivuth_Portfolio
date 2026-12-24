import { SiteNav } from '@/components/portfolio/site-nav'
import { AboutSection } from '@/components/portfolio/about-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { SkillsSection } from '@/components/portfolio/skills-section'
import { AchievementsSection } from '@/components/portfolio/achievements-section'
import { CertificatesSection } from '@/components/portfolio/certificates-section'
import { ExperiencesSection } from '@/components/portfolio/experiences-section'
import { ContactSection } from '@/components/portfolio/contact-section'
import { PageBackground } from '@/components/portfolio/page-background'
import { Reveal } from '@/components/portfolio/reveal'

export default function Page() {
  return (
    <div id="top" className="relative min-h-screen bg-background">
      <PageBackground />
      <SiteNav />
      <main className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="space-y-20 py-16 md:space-y-28 md:py-24">
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <AchievementsSection />
          <CertificatesSection />
          <ExperiencesSection />
          <ContactSection />
        </div>
      </main>
      <footer className="border-t border-border">
        <Reveal>
          <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Puthivuth Chhoeun. All rights reserved.
            </p>
          </div>
        </Reveal>
      </footer>
    </div>
  )
}
