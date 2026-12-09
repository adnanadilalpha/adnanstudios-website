import { ServicePage } from '@/app/components/ServicePage'
import { SiteShell } from '@/app/components/SiteShell'
import { landingPageRedesign } from '@/app/lib/services/landing-page-redesign'
import { serviceMetadata } from '@/app/lib/services/metadata'

export const metadata = serviceMetadata(landingPageRedesign)

export default function LandingPageRedesignPage() {
  return (
    <SiteShell>
      <ServicePage data={landingPageRedesign} />
    </SiteShell>
  )
}
