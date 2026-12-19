import { unstable_cache } from 'next/cache'
import { cache } from 'react'
import { getPayloadClient, isCmsEnabled } from '@/lib/payload'
import { defaultFaqItems } from '@/lib/faq-defaults'

export interface SiteContent {
  heroHeadline: string
  faqItems: Array<{ question: string; answer: string }>
}

const defaults: SiteContent = {
  heroHeadline:
    'Founder-led design and development for startups and SaaS teams. Strategy, conversion and onboarding UX/UI, and production engineering in Next.js, Flutter, WordPress, or Framer.',
  faqItems: defaultFaqItems,
}

const STALE_COPY =
  /\$1[,.]?000|\$3[,.]?000|\$1k|\$3k|\b1k package\b|\b3k package\b|deaftawk|moodia|hourcess|lockn|landing page design and development for startups|landing page design studio/i

function isStaleCopy(value: string) {
  return STALE_COPY.test(value)
}

async function fetchSiteContentFromDb(): Promise<SiteContent> {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({
    slug: 'site-settings',
    depth: 0,
  })

  const cmsFaq =
    settings.faqItems && settings.faqItems.length > 0
      ? settings.faqItems.map((item: { question: string; answer: string }) => ({
          question: item.question,
          answer: item.answer,
        }))
      : null

  const faqItems =
    cmsFaq &&
    !cmsFaq.some((item: { question: string; answer: string }) =>
      isStaleCopy(`${item.question} ${item.answer}`)
    )
      ? cmsFaq
      : defaults.faqItems

  return {
    heroHeadline:
      settings.heroHeadline && !isStaleCopy(settings.heroHeadline)
        ? settings.heroHeadline
        : defaults.heroHeadline,
    faqItems,
  }
}

const getCachedSiteContent = unstable_cache(fetchSiteContentFromDb, ['cms-site-settings'], {
  revalidate: 60,
  tags: ['site-settings'],
})

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (!isCmsEnabled()) {
    return defaults
  }

  try {
    return await getCachedSiteContent()
  } catch {
    return defaults
  }
})
