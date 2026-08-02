import type { Metadata, Viewport } from 'next'
import { Syne, Inter, Space_Grotesk, JetBrains_Mono, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { Navigation } from '@/components/nav/Navigation'
import { Footer } from '@/components/footer/Footer'
import { StarField } from '@/components/StarField'
import './globals.css'

// ── FONTS ─────────────────────────────────────────────────────────────────────
const syne = Syne({
  subsets:  ['latin'],
  weight:   ['700', '800'],
  variable: '--font-syne',
  display:  'swap',
})

const manrope = Manrope({
  subsets:  ['latin'],
  weight:   ['700', '800'],
  variable: '--font-manrope',
  display:  'swap',
})

const inter = Inter({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display:  'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets:  ['latin'],
  weight:   ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display:  'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets:  ['latin'],
  weight:   ['400', '500'],
  variable: '--font-jetbrains',
  display:  'swap',
})

// ── METADATA ──────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://nivrelo.com'),
  title: {
    default:  'Nivrelo — Digital Workforces for Organisations That Work Smarter',
    template: '%s | Nivrelo',
  },
  description:
    'Nivrelo builds Digital Workforces — 16 specialised AI agents working alongside your people to remove repetitive work, surface better decisions and deliver measurable results.',
  keywords: [
    'Digital Workforce', 'AI agents', 'AI automation', 'business process automation',
    'SME AI', 'managed AI services', 'AI consultancy UK', 'workflow automation',
  ],
  authors:  [{ name: 'Nivrelo', url: 'https://nivrelo.com' }],
  creator:  'Nivrelo',
  openGraph: {
    type:        'website',
    locale:      'en_GB',
    url:         'https://nivrelo.com',
    siteName:    'Nivrelo',
    title:       'Nivrelo — Digital Workforces for Organisations That Work Smarter',
    description: 'Nivrelo builds Digital Workforces — 16 specialised AI agents working alongside your people.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Nivrelo Digital Workforce' }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Nivrelo — Digital Workforces for Organisations That Work Smarter',
    description: 'Nivrelo builds Digital Workforces — 16 specialised AI agents working alongside your people.',
    images:      ['/og-image.png'],
  },
  robots: {
    index:           true,
    follow:          true,
    googleBot: {
      index:             true,
      follow:            true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor:    '#0A0F1E',
  width:         'device-width',
  initialScale:  1,
  maximumScale:  5,
}

// ── ROOT LAYOUT ───────────────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${syne.variable} ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${manrope.variable}`}
    >
      <body>
        <StarField />

        <div className="relative z-10">
          <a
            href="#main-content"
            style={{
              position:   'absolute',
              left:       '-9999px',
              top:        'auto',
              width:      '1px',
              height:     '1px',
              overflow:   'hidden',
            }}
          >
            Skip to main content
          </a>

          <Navigation />

          <main id="main-content">
            {children}
          </main>

          <Footer />
        </div>

        <Analytics />
      </body>
    </html>
  )
}
