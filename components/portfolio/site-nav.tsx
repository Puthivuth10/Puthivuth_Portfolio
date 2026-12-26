'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Contacts', href: '#contacts' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('#about')
  const [mounted, setMounted] = useState(false)
  const progressRef = useRef<HTMLSpanElement | null>(null)

  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)

    let rafId = 0
    let lastScrolled = false

    const updateScroll = () => {
      rafId = 0
      const y = window.scrollY
      const nextScrolled = y > 8
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled
        setScrolled(nextScrolled)
      }
      const bar = progressRef.current
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll)
    }

    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sectionIds = links.map((l) => l.href.slice(1))
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(`#${id}`)
          }
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      observers.forEach((o) => o.disconnect())
    }
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full px-3 pt-3 transition-all duration-500 sm:px-5',
        mounted &&
          'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-4 motion-safe:duration-700',
      )}
    >
      <nav
        className={cn(
          'relative mx-auto flex max-w-5xl items-center justify-between gap-4 overflow-hidden rounded-2xl border px-5 py-3 transition-all duration-500 md:px-7',
          scrolled
            ? 'border-border/80 bg-card/85 shadow-lg shadow-foreground/8 backdrop-blur-xl'
            : 'border-border/50 bg-card/60 shadow-sm shadow-foreground/5 backdrop-blur-md',
        )}
      >
        {/* Scroll progress bar (updated via ref to avoid scroll re-renders) */}
        <span
          ref={progressRef}
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-primary via-chart-2 to-primary"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Brand */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 md:text-base"
        >
          <span className="animate-pulse-dot size-2 rounded-full bg-primary" aria-hidden />
          <span>PUTHIVUTH CHHOEUN</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = activeId === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-sm transition-all duration-200',
                    isActive
                      ? 'bg-accent font-medium text-accent-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground',
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}

          <li className="ml-2">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full border border-border/60 bg-background/60 p-2 text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-accent hover:text-foreground"
              aria-label="Toggle theme"
            >
              {mounted && theme === 'dark' ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </button>
          </li>
        </ul>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-full p-2 text-foreground transition hover:bg-accent"
            aria-label="Toggle theme"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-full p-2 text-foreground transition hover:bg-accent"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-border/80 bg-card/90 shadow-lg backdrop-blur-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-300 md:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col gap-0.5 px-3 py-2">
            {links.map((link) => {
              const isActive = activeId === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block rounded-xl px-3 py-2.5 text-sm transition-colors',
                      isActive
                        ? 'bg-accent font-medium text-accent-foreground'
                        : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground',
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
