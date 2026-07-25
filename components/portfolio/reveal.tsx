'use client'

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/utils'

const motionEase = 'motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none'
  once?: boolean
  immediate?: boolean
  style?: CSSProperties
}

export function Reveal({
  children,
  className,
  delay = 0,
  as: Component = 'div',
  direction = 'up',
  once = true,
  immediate = false,
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (immediate) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setVisible(true)
        return
      }

      const timer = window.setTimeout(() => setVisible(true), delay)
      return () => window.clearTimeout(timer)
    }

    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, immediate, once])

  const hiddenClasses = {
    up: 'motion-safe:translate-y-8 motion-safe:opacity-0 motion-safe:blur-[6px]',
    down: 'motion-safe:-translate-y-8 motion-safe:opacity-0 motion-safe:blur-[6px]',
    left: 'motion-safe:translate-x-8 motion-safe:opacity-0 motion-safe:blur-[6px]',
    right: 'motion-safe:-translate-x-8 motion-safe:opacity-0 motion-safe:blur-[6px]',
    scale: 'motion-safe:scale-95 motion-safe:opacity-0',
    none: 'motion-safe:opacity-0',
  }

  const visibleClasses =
    'motion-safe:translate-x-0 motion-safe:translate-y-0 motion-safe:scale-100 motion-safe:opacity-100 motion-safe:blur-0'

  return (
    <Component
      ref={ref}
      className={cn(
        'motion-safe:transition-all',
        motionEase,
        !visible && hiddenClasses[direction],
        visible && visibleClasses,
        className,
      )}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  )
}
