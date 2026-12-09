import type { MetadataRoute } from 'next'
import { getAllInsights } from './lib/insights-cms'
import { caseStudyIndex } from './lib/case-study-index'
import { servicePages } from './lib/services'
import { siteUrl } from './lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const insightPosts = (await getAllInsights()).map((post) => ({
    url: `${siteUrl}/insights/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const caseStudies = caseStudyIndex.map((study) => ({
    url: `${siteUrl}/case-studies/${study.slug}`,
    lastModified: new Date(study.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const services = servicePages.map((service) => ({
    url: `${siteUrl}/${service.slug}`,
    lastModified: new Date('2026-12-10'),
    changeFrequency: 'monthly' as const,
    priority: service.slug === 'landing-page-design' ? 0.95 : 0.85,
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...services,
    {
      url: `${siteUrl}/case-studies`,
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/insights`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...caseStudies,
    ...insightPosts,
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
