'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Clarity from '@microsoft/clarity'
import { siteConfig } from '../lib/site'

function isClarityEnabled() {
  if (!siteConfig.clarityId) return false
  // Keep local + Vercel preview sessions out of production recordings
  if (process.env.NODE_ENV !== 'production') return false
  if (process.env.NEXT_PUBLIC_VERCEL_ENV && process.env.NEXT_PUBLIC_VERCEL_ENV !== 'production') {
    return false
  }
  return true
}

/**
 * Official @microsoft/clarity client bootstrap for the App Router.
 * Keeps root layout as a Server Component while initializing Clarity once,
 * tagging the current route, and signaling analytics consent for EEA/UK/CH.
 */
export function MicrosoftClarity() {
  const pathname = usePathname()
  const booted = useRef(false)

  useEffect(() => {
    if (!isClarityEnabled() || booted.current) return

    Clarity.init(siteConfig.clarityId)
    // Project is not gated behind a banner today; grant analytics so Clarity
    // can use cookies in consent-required regions (Consent API v2).
    Clarity.consentV2({
      ad_Storage: 'denied',
      analytics_Storage: 'granted',
    })
    Clarity.setTag('site', 'adnanstudios')
    Clarity.setTag('product', 'portfolio')
    booted.current = true
  }, [])

  useEffect(() => {
    if (!isClarityEnabled() || !booted.current || !pathname) return

    // Tag the soft-nav route so recordings/filters stay accurate in the App Router.
    Clarity.setTag('page', pathname)
    const section = pathname.split('/').filter(Boolean)[0] || 'home'
    Clarity.setTag('section', section)
  }, [pathname])

  return null
}
