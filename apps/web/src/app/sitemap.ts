import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/menu/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/tentang/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/catering/`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/kontak/`, changeFrequency: 'monthly', priority: 0.7 },
  ]
}
