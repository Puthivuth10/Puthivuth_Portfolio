'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

type LightboxImageProps = {
  src: string
  alt: string
  className?: string
}

export function LightboxImage({
  src,
  alt,
  className = '',
}: LightboxImageProps) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return

    document.body.style.overflow = 'hidden'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [open])


  return (
    <>
      {/* Normal image */}
      <button
        onClick={() => setOpen(true)}
        className="group relative flex h-full w-full items-center justify-center overflow-hidden cursor-zoom-in"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`max-h-full max-w-full object-contain ${className}`}
        />

        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/30 group-hover:opacity-100">
          <ZoomIn className="h-8 w-8 text-white" />
        </div>
      </button>


      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 p-8"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >

                {/* Image zoom animation */}
                <motion.img
                  src={src}
                  alt={alt}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-full max-w-full object-contain"
                  initial={{
                    scale: 0.7,
                    opacity: 0
                  }}
                  animate={{
                    scale: 1,
                    opacity: 1
                  }}
                  exit={{
                    scale: 0.7,
                    opacity: 0
                  }}
                  transition={{
                    duration: 0.25,
                    ease: "easeOut"
                  }}
                />


                {/* Close button */}
                <button
                  onClick={() => setOpen(false)}
                  className="absolute right-6 top-6 rounded-full bg-white/20 p-3 text-white backdrop-blur hover:bg-white/30"
                >
                  <X className="h-7 w-7" />
                </button>

              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}