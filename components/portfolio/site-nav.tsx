'use client'

import { useEffect, useState } from 'react'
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


const navLinkClass =
  'relative text-sm text-muted-foreground transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full'


export function SiteNav() {

  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  const { theme, setTheme } = useTheme()


  useEffect(() => {
    setMounted(true)

    const onScroll = () =>
      setScrolled(window.scrollY > 8)

    onScroll()

    window.addEventListener(
      'scroll',
      onScroll,
      { passive: true }
    )

    return () =>
      window.removeEventListener(
        'scroll',
        onScroll
      )

  }, [])


  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-500',
        mounted &&
          'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-4 motion-safe:duration-700',

        scrolled
          ? 'border-border bg-background/85 shadow-sm shadow-foreground/5 backdrop-blur-md'
          : 'border-transparent bg-background'
      )}
    >

      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-8">


        {/* Logo */}
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-foreground md:text-base"
        >
          PUTHIVUTH CHHOEUN
        </a>



        {/* Desktop Menu */}
        <ul className="hidden items-center gap-6 md:flex">

          {links.map((link) => (

            <li key={link.href}>
              <a
                href={link.href}
                className={navLinkClass}
              >
                {link.label}
              </a>
            </li>

          ))}



          {/* Theme Button */}
          <li>

            <button
              type="button"
              onClick={() =>
                setTheme(
                  theme === 'dark'
                    ? 'light'
                    : 'dark'
                )
              }
              className="rounded-md p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"
              aria-label="Toggle theme"
            >

              {mounted && theme === 'dark'
                ? <Sun className="size-5" />
                : <Moon className="size-5" />
              }

            </button>

          </li>


        </ul>




        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 md:hidden">


          {/* Theme Button */}
          <button
            type="button"
            onClick={() =>
              setTheme(
                theme === 'dark'
                  ? 'light'
                  : 'dark'
              )
            }
            className="rounded-md p-1.5 text-foreground"
            aria-label="Toggle theme"
          >

            {mounted && theme === 'dark'
              ? <Sun className="size-5" />
              : <Moon className="size-5" />
            }

          </button>



          {/* Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md p-1.5 text-foreground"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >

            {open
              ? <X className="size-5" />
              : <Menu className="size-5" />
            }

          </button>


        </div>


      </nav>




      {/* Mobile Menu */}
      {open && (

        <div
          id="mobile-menu"
          className="border-t border-border bg-background motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-300 md:hidden"
        >

          <ul className="mx-auto flex max-w-5xl flex-col px-5 py-2">

            {links.map((link)=>(

              <li key={link.href}>

                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>

              </li>

            ))}

          </ul>

        </div>

      )}

    </header>
  )
}