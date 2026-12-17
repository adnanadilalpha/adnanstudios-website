import { siteConfig, siteUrl } from './site'

export const organizationId = `${siteUrl}/#organization`

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.owner,
    jobTitle: 'Landing Page Designer & Developer',
    description: siteConfig.description,
    url: siteUrl,
    worksFor: {
      '@type': 'ProfessionalService',
      '@id': organizationId,
      name: siteConfig.name,
    },
    sameAs: Object.values(siteConfig.social),
    knowsAbout: [
      'Landing Page Design',
      'Landing Page Design Services',
      'Landing Page Development',
      'SaaS Landing Page Design',
      'Ecommerce Landing Page Design',
      'Landing Page Redesign',
      'UI/UX Design',
      'Web Design Studio',
      'Product Design',
      'MVP Development',
      'Figma',
      'Figma to Next.js',
      'Figma to WordPress',
      'Next.js',
      'Flutter',
      'WordPress',
      'Zero Handoff Development',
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
    priceRange: '$1000-$3000+',
    image: `${siteUrl}/opengraph-image`,
    logo: `${siteUrl}/apple-icon`,
    serviceType: [
      'Landing Page Design',
      'Landing Page Design Services',
      'Landing Page Development',
      'SaaS Landing Page Design',
      'Ecommerce Landing Page Design',
      'Landing Page Redesign',
      'UI/UX Design',
      'Web Design',
      'Product Design',
      'MVP Development',
      'Figma to Next.js',
      'Figma to WordPress',
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Starter Package',
        price: '1000',
        priceCurrency: 'USD',
        url: `${siteUrl}/#packages`,
      },
      {
        '@type': 'Offer',
        name: 'Pro Package',
        price: '3000',
        priceCurrency: 'USD',
        url: `${siteUrl}/#packages`,
      },
    ],
  }
}

export function serviceSchemas() {
  const services = [
    {
      name: 'Starter',
      price: '1000',
      description:
        'Zero Handoff starter package. Figma design and production build for a landing page or small MVP slice (up to about 6 screens). Next.js, Flutter, or WordPress — one person from wireframe to shipped product.',
    },
    {
      name: 'Pro',
      price: '3000',
      description:
        'Zero Handoff product MVP package. Full Figma to production workflow for up to about 15 screens with post-launch support.',
    },
    {
      name: 'Custom',
      price: null as string | null,
      description:
        'Custom Zero Handoff engagement. Full product scope, design system, ongoing maintenance, and priority support. Pricing scoped per project.',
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
