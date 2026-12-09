import { ecommerceLandingPageDesign } from './ecommerce-landing-page-design'
import { landingPageDesign } from './landing-page-design'
import { landingPageDevelopment } from './landing-page-development'
import { landingPageRedesign } from './landing-page-redesign'
import { saasLandingPageDesign } from './saas-landing-page-design'
import type { ServicePageData } from './types'

export type { ServicePageData }

export const servicePages: ServicePageData[] = [
  landingPageDesign,
  saasLandingPageDesign,
  ecommerceLandingPageDesign,
  landingPageDevelopment,
  landingPageRedesign,
]

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return servicePages.find((service) => service.slug === slug)
}

export const serviceSlugs = servicePages.map((service) => service.slug)
