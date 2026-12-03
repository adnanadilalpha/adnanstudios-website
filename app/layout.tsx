import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { fontBody, fontDisplay, fontMono } from './fonts'
import { GoogleAnalytics } from './components/GoogleAnalytics'
import { MicrosoftClarity } from './components/MicrosoftClarity'
import {
  personSchema,
  professionalServiceSchema,
  serviceSchemas,
} from './lib/schema'
import { siteConfig, siteUrl } from './lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: '%s | Adnan Studios',
  },
  description: siteConfig.description,
  keywords: [
    'ux ui design studio',
    'ui ux design studio',
    'web design studio',
    'website design studio',
    'product design studio',
    'app design studio',
    'mobile app design studio',
    'ui ux designer',
    'web designer',
    'product designer',
    'ux design agency',
    'ui design agency',
    'web design agency',
    'mvp development studio',
    'product design for startups',
    'saas product design',
    'landing page design',
    'website redesign',
    'figma to next.js',
    'figma to flutter',
    'figma to code',
    'zero handoff',
    'mvp design and development',
    'startup design studio pakistan',
    'nextjs developer',
    'flutter developer',
    'wordpress developer',
    'adnan studios',
    'adnan adil',
  ],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.owner,
  publisher: siteConfig.name,
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    creator: '@adnanadil',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    types: {
      'application/xml': `${siteUrl}/sitemap.xml`,
    },
  },
  category: 'Professional Services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    publisher: {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#organization`,
      name: siteConfig.name,
    },
    author: {
      '@type': 'Person',
      name: siteConfig.owner,
    },
  }

  return (
    <html
      lang="en"
      className={`${fontBody.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {serviceSchemas().map((service, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
          />
        ))}
      </head>
      <body className="font-sans antialiased">
        {children}
        <GoogleAnalytics />
        <MicrosoftClarity />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
