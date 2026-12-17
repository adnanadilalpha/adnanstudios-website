import type { Metadata } from 'next'
import { HomePage } from '@/app/components/HomePage'
import { siteConfig, siteUrl, socialShareImage } from '@/app/lib/site'
import { getSiteContent } from '@/lib/site-content'

export const revalidate = 60

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteUrl,
    images: [socialShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [socialShareImage.url],
  },
}

export default async function Home() {
  const content = await getSiteContent()

  return <HomePage content={content} />
}
