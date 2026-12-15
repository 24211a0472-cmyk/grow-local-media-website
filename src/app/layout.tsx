import type { Metadata, Viewport } from 'next'
import {
  Inter,
  Manrope,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
} from 'next/font/google'
import { siteConfig } from '@/content/site'
import { defaultDescription, defaultTitle } from '@/lib/seo'
import { getSiteUrl } from '@/lib/utils'
import '@/styles/globals.css'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { AnalyticsListener } from '@/components/system/AnalyticsListener'
import { MotionController } from '@/components/system/MotionController'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const notoTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  weight: ['500', '600', '700'],
  variable: '--font-telugu',
  display: 'swap',
  preload: false,
})

const notoTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['500', '600', '700'],
  variable: '--font-tamil',
  display: 'swap',
  preload: false,
})

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
  preload: false,
})

const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['500', '600', '700'],
  variable: '--font-bengali',
  display: 'swap',
  preload: false,
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: '%s | Grow Local Media',
  },
  description: defaultDescription,
  applicationName: siteConfig.name,
  keywords: [
    'influencer marketing India',
    'creator marketing agency',
    'UGC video production',
    'regional creator campaigns',
    'paid social advertising',
    'D2C marketing India',
    'Grow Local Media',
    'GLM',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.name,
    title: defaultTitle,
    description: defaultDescription,
    url: '/',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Grow Local Media — Turn creator content into customer growth.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f7f8f4',
  colorScheme: 'light',
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteUrl,
  description: defaultDescription,
  slogan: 'Turn creator content into customer growth.',
  email: siteConfig.email,
  telephone: '+91-8522023421',
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: siteConfig.email,
      telephone: '+91-8522023421',
      areaServed: 'IN',
      availableLanguage: ['English', 'Telugu', 'Tamil', 'Hindi', 'Marathi', 'Bengali'],
    },
  ],
}

const schemaMarkup = JSON.stringify(organizationSchema).replace(/</g, '\\u003c')

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${manrope.variable} ${inter.variable} ${notoTelugu.variable} ${notoTamil.variable} ${notoDevanagari.variable} ${notoBengali.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AnalyticsListener />
        <MotionController />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaMarkup }}
        />
      </body>
    </html>
  )
}
