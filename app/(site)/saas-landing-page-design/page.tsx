import { ServicePage } from '@/app/components/ServicePage'
import { SiteShell } from '@/app/components/SiteShell'
import { saasLandingPageDesign } from '@/app/lib/services/saas-landing-page-design'
import { serviceMetadata } from '@/app/lib/services/metadata'

export const metadata = serviceMetadata(saasLandingPageDesign)

export default function SaasLandingPageDesignPage() {
  return (
    <SiteShell>
      <ServicePage data={saasLandingPageDesign} />
    </SiteShell>
  )
}
