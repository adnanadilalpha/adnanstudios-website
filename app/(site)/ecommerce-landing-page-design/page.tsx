import { ServicePage } from '@/app/components/ServicePage'
import { SiteShell } from '@/app/components/SiteShell'
import { ecommerceLandingPageDesign } from '@/app/lib/services/ecommerce-landing-page-design'
import { serviceMetadata } from '@/app/lib/services/metadata'

export const metadata = serviceMetadata(ecommerceLandingPageDesign)

export default function EcommerceLandingPageDesignPage() {
  return (
    <SiteShell>
      <ServicePage data={ecommerceLandingPageDesign} />
    </SiteShell>
  )
}
