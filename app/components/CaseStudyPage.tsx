import type { Metadata } from 'next'
import { CaseStudyTemplate } from './CaseStudyTemplate'
import { SiteShell } from './SiteShell'
import { organizationId } from '../lib/schema'
import { siteConfig, siteUrl } from '../lib/site'
import type { CaseStudyData } from '../lib/case-studies'

export function caseStudyMetadata(data: CaseStudyData): Metadata {
  const url = `${siteUrl}/case-studies/${data.slug}`
  const ogImage = data.coverImage.startsWith('http')
    ? data.coverImage
    : `${siteUrl}${data.coverImage}`

  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    keywords: data.keywords,
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      type: 'article',
      url,
      images: [{ url: ogImage, width: 1600, height: 1000, alt: data.coverImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.metaTitle,
      description: data.metaDescription,
      images: [ogImage],
    },
    alternates: { canonical: url },
  }
}

export function CaseStudyPage({ data }: { data: CaseStudyData }) {
  const url = `${siteUrl}/case-studies/${data.slug}`
  const image = data.coverImage.startsWith('http')
    ? data.coverImage
    : `${siteUrl}${data.coverImage}`

  const creativeWork = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: data.metaTitle,
    headline: `${data.title} Case Study`,
    description: data.metaDescription,
    image,
    url,
    datePublished: data.publishedAt,
    dateModified: data.updatedAt,
    author: {
      '@type': 'Person',
      name: siteConfig.owner,
      url: siteUrl,
    },
    creator: {
      '@type': 'Person',
      name: siteConfig.owner,
    },
    publisher: {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteConfig.name,
      url: siteUrl,
    },
    about: {
      '@type': 'ProfessionalService',
      '@id': organizationId,
      name: siteConfig.name,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  }

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWork) }}
      />
      <div className="pt-24 sm:pt-28">
        <CaseStudyTemplate data={data} />
      </div>
    </SiteShell>
  )
}
