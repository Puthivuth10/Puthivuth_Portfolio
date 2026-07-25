import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Fraunces } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/portfolio/theme-provider'


const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans'
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono'
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces'
})


export const metadata: Metadata = {
  title: 'Puthivuth Chhoeun',
  description:
    'Portfolio of Puthivuth Chhoeun, a Data Science & Engineering (Honor Program) student at the Royal University of Phnom Penh and English Education student at the Institute of Foreign Languages.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}


export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: 'white'
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: 'black'
    },
  ],
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`
        bg-background
        ${geistSans.variable}
        ${geistMono.variable}
        ${fraunces.variable}
      `}
    >

      <body className="font-sans antialiased">

        <ThemeProvider>

          {children}

        </ThemeProvider>


        {process.env.NODE_ENV === 'production' && (
          <Analytics />
        )}

      </body>

    </html>
  )
}