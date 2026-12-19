import type { Metadata } from 'next'
import { siteUrl, socialShareImage } from '@/app/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service for Adnan Studios product and conversion design engagements, website use, and intellectual property.',
  openGraph: {
    type: 'website',
    title: 'Terms of Service | Adnan Studios',
    description:
      'Terms for Adnan Studios product and conversion design services.',
    url: `${siteUrl}/terms`,
    images: [socialShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service | Adnan Studios',
    images: [socialShareImage.url],
  },
  alternates: {
    canonical: `${siteUrl}/terms`,
  },
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children
}
