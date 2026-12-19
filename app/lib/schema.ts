import { siteConfig, siteUrl } from './site'

export const organizationId = `${siteUrl}/#organization`

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.owner,
    jobTitle: 'Founder, Product & Conversion Studio',
    description: siteConfig.description,
    url: siteUrl,
    worksFor: {
      '@type': 'ProfessionalService',
      '@id': organizationId,
      name: siteConfig.name,
    },
    sameAs: Object.values(siteConfig.social),
    knowsAbout: [
      'Product Design',
      'Conversion Design',
      'Onboarding UX',
      'MVP Development',
      'SaaS Product Design',
      'UI/UX Design',
      'Figma',
      'Figma to Next.js',
      'Figma to WordPress',
      'Figma to Framer',
      'Next.js',
      'Flutter',
      'WordPress',
      'Framer',
      'Zero Handoff Development',
      'Landing Page Design',
      'SaaS Landing Page Design',
    ],
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    logo: `${siteUrl}/apple-icon`,
    sameAs: Object.values(siteConfig.social),
    founder: {
      '@type': 'Person',
      name: siteConfig.owner,
    },
  }
}

export function professionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#service`,
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    parentOrganization: {
      '@id': organizationId,
    },
    founder: {
      '@type': 'Person',
      name: siteConfig.owner,
    },
    sameAs: Object.values(siteConfig.social),
    areaServed: 'Worldwide',
    priceRange: '$5000-$15000+',
    image: `${siteUrl}/opengraph-image`,
    logo: `${siteUrl}/apple-icon`,
    serviceType: [
      'Product Design',
      'Conversion Design',
      'Onboarding UX',
      'MVP Development',
      'Product Redesign',
      'UI/UX Design',
      'Figma to Next.js',
      'Figma to Flutter',
      'Figma to WordPress',
      'Figma to Framer',
      'Landing Page Design',
      'SaaS Landing Page Design',
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Starter Package',
        price: '5000',
        priceCurrency: 'USD',
        url: `${siteUrl}/#packages`,
      },
      {
        '@type': 'Offer',
        name: 'Professional Package',
        price: '15000',
        priceCurrency: 'USD',
        url: `${siteUrl}/#packages`,
      },
      {
        '@type': 'Offer',
        name: 'Enterprise Package',
        priceCurrency: 'USD',
        url: `${siteUrl}/#packages`,
        description:
          'Custom Embedded Product Partner engagement. Full product ownership and priority delivery on a flexible or ongoing timeline.',
      },
    ],
  }
}

export function serviceSchemas() {
  const services = [
    {
      name: 'Starter',
      price: '5000',
      description:
        'Starter package, $5,000 over 4–6 weeks. Product Sprint, Conversion & Onboarding Redesign, or a focused MVP slice. Figma UX/UI plus a live production build in Next.js, Flutter, WordPress, or Framer.',
    },
    {
      name: 'Professional',
      price: '15000',
      description:
        'Professional package, $15,000 over 6–8 weeks. Full MVP Build or Product Redesign & Rebuild. End-to-end UX/UI plus a production build.',
    },
    {
      name: 'Enterprise',
      price: null as string | null,
      description:
        'Enterprise package, custom pricing on a flexible or ongoing timeline. Embedded Product Partner with full product ownership and priority delivery.',
    },
  ]

  return services.map((service) => {
    const offer =
      service.price != null
        ? {
            '@type': 'Offer' as const,
            price: service.price,
            priceCurrency: 'USD',
            description: service.description,
          }
        : {
            '@type': 'Offer' as const,
            priceCurrency: 'USD',
            description: service.description,
            availability: 'https://schema.org/InStock',
          }

    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${service.name} Package`,
      provider: {
        '@type': 'ProfessionalService',
        '@id': organizationId,
        name: siteConfig.name,
        url: siteUrl,
      },
      offers: offer,
      description: service.description,
    }
  })
}

export function faqSchema(
  items: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function articleSchema(post: {
  title: string
  description: string
  slug: string
  publishedAt: string
  updatedAt: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Person',
      name: siteConfig.owner,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/favicon.ico`,
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/insights/${post.slug}`,
    },
  }
}
