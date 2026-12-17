import type { Metadata } from 'next'
import { siteUrl, socialShareImage } from '../site'
import type { ServicePageData } from './types'

export function serviceMetadata(data: ServicePageData): Metadata {
  const url = `${siteUrl}/${data.slug}`
  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    keywords: data.keywords,
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      type: 'website',
      url,
      images: [socialShareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.metaTitle,
      description: data.metaDescription,
      images: [socialShareImage.url],
    },
    alternates: { canonical: url },
  }
}
