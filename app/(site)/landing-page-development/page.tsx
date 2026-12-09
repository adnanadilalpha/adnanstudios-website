import { ServicePage } from '@/app/components/ServicePage'
import { SiteShell } from '@/app/components/SiteShell'
import { landingPageDevelopment } from '@/app/lib/services/landing-page-development'
import { serviceMetadata } from '@/app/lib/services/metadata'

export const metadata = serviceMetadata(landingPageDevelopment)

export default function LandingPageDevelopmentPage() {
  return (
    <SiteShell>
      <ServicePage data={landingPageDevelopment} />
    </SiteShell>
  )
}
