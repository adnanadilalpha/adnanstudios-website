import { ServicePage } from '@/app/components/ServicePage'
import { SiteShell } from '@/app/components/SiteShell'
import { landingPageDesign } from '@/app/lib/services/landing-page-design'
import { serviceMetadata } from '@/app/lib/services/metadata'

export const metadata = serviceMetadata(landingPageDesign)

export default function LandingPageDesignPage() {
  return (
    <SiteShell>
      <ServicePage data={landingPageDesign} />
    </SiteShell>
  )
}
