import type { Metadata } from 'next'
import { getSiteUrl } from '@/lib/utils'

export const siteName = 'Grow Local Media'

export const defaultTitle = 'Grow Local Media | Influencer Marketing, UGC & Creator Campaigns'

export const defaultDescription =
  'Grow Local Media helps Indian D2C brands and businesses grow through influencer marketing, UGC video production, regional creator campaigns and paid social amplification across India.'

type PageMetadataInput = {
  title: string
  description: string
  path: string
  fullTitle?: string
}

export function pageMetadata({ title, description, path, fullTitle }: PageMetadataInput): Metadata {
  const socialTitle = fullTitle ?? `${title} | ${siteName}`
  const url = new URL(path, `${getSiteUrl()}/`).toString()

  return {
    title: fullTitle ? { absolute: fullTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName,
      title: socialTitle,
      description,
      url,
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
      title: socialTitle,
      description,
      images: ['/og-image.png'],
    },
  }
}
