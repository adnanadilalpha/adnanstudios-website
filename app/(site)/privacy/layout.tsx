import type { Metadata } from 'next'
import { siteUrl, socialShareImage } from '@/app/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Adnan Studios handles contact form data, Calendly bookings, Google Analytics, and Microsoft Clarity on our landing page design studio website.',
  openGraph: {
    type: 'website',
    title: 'Privacy Policy | Adnan Studios',
    description:
      'How Adnan Studios handles contact forms, Calendly, Analytics, and Clarity.',
    url: `${siteUrl}/privacy`,
    images: [socialShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Adnan Studios',
    images: [socialShareImage.url],
  },
  alternates: {
    canonical: `${siteUrl}/privacy`,
  },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children
}
