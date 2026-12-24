import fs from 'node:fs'
import path from 'node:path'
import type { CSSProperties } from 'react'
import { Award } from 'lucide-react'
import { SectionHeading } from './projects-section'
import { LightboxImage } from './lightbox-image'
import { Reveal } from './reveal'
import { SnowCap } from './christmas-effects'

const CERTIFICATES_DIR = path.join(process.cwd(), 'public', 'certificates')
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif'])

const ROTATIONS = [-8, 5, -4, 9, -6, 3, -10, 6, -3, 7, -5, 4]
const OFFSETS_X = [-10, 8, -14, 12, -6, 14, -12, 10, -8, 12, -16, 6]
const OFFSETS_Y = [-12, 14, -8, 18, -16, 10, 4, -14, 16, -10, 12, -6]
const WIDTH_CLASSES = [
  'w-44 sm:w-56 md:w-64',
  'w-48 sm:w-60 md:w-72',
  'w-40 sm:w-52 md:w-60',
  'w-48 sm:w-56 md:w-68',
]

type CertificateItem = {
  filename: string
  src: string
  alt: string
  rotation: number
  offsetX: number
  offsetY: number
  widthClass: string
  zIndex: number
}

function formatCertificateAlt(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, '')
  const cleaned = withoutExt.replace(/[-_]+/g, ' ').trim()
  return cleaned ? `${cleaned} certificate` : 'Certificate'
}

function hashSeed(input: string): number {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return hash
}

function getCertificates(): CertificateItem[] {
  if (!fs.existsSync(CERTIFICATES_DIR)) {
    return []
  }

  return fs
    .readdirSync(CERTIFICATES_DIR, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()),
    )
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((filename, index) => {
      const seed = hashSeed(filename) + index * 7
      return {
        filename,
        src: `/certificates/${encodeURIComponent(filename)}`,
        alt: formatCertificateAlt(filename),
        rotation: ROTATIONS[seed % ROTATIONS.length],
        offsetX: OFFSETS_X[(seed + 3) % OFFSETS_X.length],
        offsetY: OFFSETS_Y[(seed + 5) % OFFSETS_Y.length],
        widthClass: WIDTH_CLASSES[(seed + 1) % WIDTH_CLASSES.length],
        zIndex: (index % 5) + 1,
      }
    })
}

const BREEZE_CLASSES = ['animate-cert-breeze-a', 'animate-cert-breeze-b', 'animate-cert-breeze-c'] as const

export function CertificatesSection() {
  const certificates = getCertificates()

  return (
    <section id="certificates" className="scroll-mt-24 overflow-x-clip">
      <Reveal>
        <SectionHeading eyebrow="Credentials" title="Certificates" />
      </Reveal>

      {certificates.length === 0 ? (
        <Reveal delay={80}>
          <div className="animate-bio-aurora mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/70 px-6 py-14 text-center backdrop-blur-md">
            <div className="animate-cert-empty-award flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-sm">
              <Award className="size-6" />
            </div>
            <p className="mt-4 text-sm font-medium text-foreground">
              Certificates will be added here soon.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Add certificate images into <code className="rounded bg-secondary px-1.5 py-0.5 font-mono">public/certificates/</code> to display them here automatically.
            </p>
          </div>
        </Reveal>
      ) : (
        <Reveal delay={60}>
          <div className="relative mt-8">
            <SnowCap className="absolute -top-2.5 left-4 right-4 z-20 w-[calc(100%-2rem)]" />
            <div className="glass-rim overflow-hidden rounded-3xl border border-border/80 bg-card/78 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-border/60 bg-background/35 px-5 py-3 sm:px-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-xs">
                <span className="size-1.5 rounded-full bg-primary/80" aria-hidden />
                Pinboard
              </span>
              <span className="font-mono text-[11px] text-muted-foreground/80">
                {certificates.length} {certificates.length === 1 ? 'certificate' : 'certificates'}
              </span>
            </div>
            <div className="pinboard-surface flex flex-wrap items-center justify-center gap-4 px-4 py-10 sm:gap-2 sm:px-8 sm:py-14">
          {certificates.map((cert, index) => {
            const cardStyle = {
              '--cert-rot': `${cert.rotation}deg`,
              '--cert-x': `${cert.offsetX}px`,
              '--cert-y': `${cert.offsetY}px`,
            } as CSSProperties

            const floatStyle = {
              animationDuration: `${3.6 + (index % 4) * 0.45}s`,
              animationDelay: `${-index * 0.95}s`,
            } as CSSProperties

            const breezeClass = BREEZE_CLASSES[index % BREEZE_CLASSES.length]

            return (
              <Reveal
                key={cert.filename}
                delay={Math.min(index * 60, 480)}
                direction="scale"
                className="group/cert relative -mx-1 -my-1 [z-index:var(--cert-z)] hover:z-40 focus-within:z-40 sm:-mx-3 sm:-my-2"
                style={{ '--cert-z': cert.zIndex } as CSSProperties}
              >
                <div
                  style={floatStyle}
                  className={`${breezeClass} group-hover/cert:[animation-play-state:paused] group-focus-within/cert:[animation-play-state:paused]`}
                >
                  <div
                    style={cardStyle}
                    className={`${cert.widthClass} relative rounded-xl border border-border/80 bg-card/95 p-2 pb-4 shadow-lg shadow-foreground/12 backdrop-blur-sm transition-all duration-300 ease-out [transform:translate(var(--cert-x),var(--cert-y))_rotate(var(--cert-rot))] group-hover/cert:border-primary/40 group-hover/cert:shadow-2xl group-hover/cert:shadow-primary/20 group-hover/cert:[transform:translate(0px,0px)_rotate(0deg)_scale(1.08)] group-focus-within/cert:shadow-2xl group-focus-within/cert:[transform:translate(0px,0px)_rotate(0deg)_scale(1.08)] sm:p-2.5 sm:pb-5`}
                  >
                    {/* Cozy candy-cane masking-tape strip */}
                    <span
                      aria-hidden
                      className="candy-tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2 -rotate-2 rounded-[2px] border border-primary/25 shadow-sm"
                    />
                    <div className="overflow-hidden rounded-lg bg-secondary">
                      <LightboxImage
                        src={cert.src}
                        alt={cert.alt}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
            </div>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  )
}
