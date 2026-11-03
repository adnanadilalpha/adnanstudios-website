import { siteConfig, siteUrl } from './site'

export const organizationId = `${siteUrl}/#organization`

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.owner,
    jobTitle: 'Product Designer & Developer',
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
      'MVP Development',
      'SaaS Product Design',
      'Landing Page Design',
      'Design Studio',
      'Figma',
      'Figma to Code',
      'Figma to Next.js',
      'Figma to Flutter',
      'Next.js',
      'Flutter',
      'WordPress',
      'Zero Handoff Development',
      'FinTech Design',
      'Accessibility Design',
      'UI/UX Design',
    ],
  }
}

export function professionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': organizationId,
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    founder: {
      '@type': 'Person',
      name: siteConfig.owner,
    },
    sameAs: Object.values(siteConfig.social),
    areaServed: 'Worldwide',
    priceRange: '$5000-$15000+',
    serviceType: [
      'Product Design',
      'MVP Development',
      'SaaS Product Design',
      'Landing Page Design',
      'Figma to Next.js',
      'Figma to Flutter',
      'Figma to Code',
      'Web App Design',
    ],
  }
}

export function serviceSchemas() {
  const services = [
    {
      name: 'Starter',
      price: '5000',
      description:
        'Zero Handoff MVP package. Figma design and production build for up to 10 screens. Next.js, Flutter, or WordPress — one person from wireframe to shipped product.',
    },
    {
      name: 'Professional',
      price: '15000',
      description:
        'Zero Handoff scale package. Full Figma to production workflow for up to 30 screens with user testing and post-launch support.',
    },
    {
      name: 'Enterprise',
      price: null as string | null,
      description:
        'Custom Zero Handoff engagement. Unlimited screens, design system, accessibility audit, and ongoing maintenance. Pricing scoped per project.',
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
        url: `${siteUrl}/images/logo.png`,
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
