import fs from 'node:fs'
import path from 'node:path'
import type { CSSProperties } from 'react'
import { Award } from 'lucide-react'
import { SectionHeading } from './projects-section'
import { LightboxImage } from './lightbox-image'
import { Reveal } from './reveal'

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

export function CertificatesSection() {
  const certificates = getCertificates()

  return (
    <section id="certificates" className="scroll-mt-24 overflow-x-clip">
      <Reveal>
        <SectionHeading eyebrow="Credentials" title="Certificates" />
      </Reveal>

      {certificates.length === 0 ? (
        <Reveal delay={80}>
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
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
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 px-4 py-10 sm:gap-2 sm:px-8 sm:py-12">
          {certificates.map((cert, index) => {
            const cardStyle = {
              '--cert-rot': `${cert.rotation}deg`,
              '--cert-x': `${cert.offsetX}px`,
              '--cert-y': `${cert.offsetY}px`,
            } as CSSProperties

            return (
              <Reveal
                key={cert.filename}
                delay={Math.min(index * 60, 480)}
                direction="scale"
                className="relative -mx-1 -my-1 [z-index:var(--cert-z)] hover:z-40 focus-within:z-40 sm:-mx-3 sm:-my-2"
                style={{ '--cert-z': cert.zIndex } as CSSProperties}
              >
                <div
                  style={cardStyle}
                  className={`${cert.widthClass} rounded-xl border border-border bg-card p-1.5 shadow-md shadow-foreground/10 transition-all duration-300 ease-out [transform:translate(var(--cert-x),var(--cert-y))_rotate(var(--cert-rot))] hover:shadow-2xl hover:shadow-foreground/20 hover:[transform:translate(0px,0px)_rotate(0deg)_scale(1.08)] focus-within:shadow-2xl focus-within:[transform:translate(0px,0px)_rotate(0deg)_scale(1.08)] sm:p-2`}
                >
                  <div className="overflow-hidden rounded-lg bg-secondary">
                    <LightboxImage
                      src={cert.src}
                      alt={cert.alt}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      )}
    </section>
  )
}
