import Clarity from '@microsoft/clarity'
import { siteConfig } from './site'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

function clarityReady() {
  return (
    typeof window !== 'undefined' &&
    Boolean(siteConfig.clarityId) &&
    process.env.NODE_ENV === 'production'
  )
}

function clarityEvent(eventName: string) {
  if (!clarityReady()) return
  try {
    Clarity.event(eventName)
  } catch {
    /* Clarity may not be initialized yet on first paint */
  }
}

function clarityTag(key: string, value: string | string[]) {
  if (!clarityReady()) return
  try {
    Clarity.setTag(key, value)
  } catch {
    /* ignore */
  }
}

function clarityUpgrade(reason: string) {
  if (!clarityReady()) return
  try {
    Clarity.upgrade(reason)
  } catch {
    /* ignore */
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params)
  }

  // Clarity custom events are name-only; encode key context in the event name
  // and mirror useful dimensions as session tags for filtering recordings.
  clarityEvent(eventName)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      clarityTag(key, String(value))
    }
  }
}

export function trackCalendlyClick(location: string) {
  trackEvent('calendly_click', { location })
  clarityUpgrade(`calendly:${location}`)
}

export function trackPackageClick(tier: string) {
  trackEvent('package_get_started', { package_tier: tier })
  clarityTag('funnel', 'package')
  clarityUpgrade(`package:${tier}`)
}

export function trackCaseStudyLiveClick(project: string) {
  trackEvent('case_study_live_click', { project })
}

export function trackOutboundClick(platform: string) {
  trackEvent('outbound_click', { platform })
}

export function trackScrollDepth(slug: string, depth: number) {
  trackEvent('article_scroll_depth', { article_slug: slug, depth_percent: depth })
}

export function trackArticleTimeOnPage(slug: string, seconds: number) {
  trackEvent('article_time_on_page', { article_slug: slug, seconds })
}

/** High-intent contact brief submission — prioritize the session recording. */
export function trackContactSubmit(meta: {
  projectType: string
  budget: string
}) {
  trackEvent('contact_brief_submit', {
    project_type: meta.projectType,
    budget: meta.budget,
  })
  clarityTag('funnel', 'contact')
  clarityUpgrade(`contact:${meta.budget}`)
}

export function trackContactOpen(source?: string) {
  trackEvent('contact_modal_open', { source: source || 'unknown' })
}
