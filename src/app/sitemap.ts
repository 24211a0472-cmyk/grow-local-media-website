import type { MetadataRoute } from 'next'
import { portfolioItems } from '@/content/portfolio'
import { getSiteUrl } from '@/lib/utils'

type SitemapRoute = {
  path: string
  changeFrequency: 'weekly' | 'monthly' | 'yearly'
  priority: number
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl()
  const lastModified = new Date()

  const routes: SitemapRoute[] = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/creators', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/packages', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/process', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/work', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/about', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.8 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.2 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.2 },
  ]

  const workRoutes = portfolioItems.map((item) => ({
    path: `/work/${item.slug}`,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  return [...routes, ...workRoutes].map((route) => ({
    url: `${base}${route.path === '/' ? '' : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
