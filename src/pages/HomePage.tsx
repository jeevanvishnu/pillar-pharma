import { Footer } from '../components/layout/Footer'
import { PageLayout } from '../components/layout/PageLayout'
import { AboutSection } from '../features/home/components/AboutSection'
import { CtaSection } from '../features/home/components/CtaSection'
import { GlobalPresenceSection } from '../features/home/components/GlobalPresenceSection'
import { HeroSection } from '../features/home/components/HeroSection'
import { ImpactSection } from '../features/home/components/ImpactSection'
import { PillarsDnaSection } from '../features/home/components/PillarsDnaSection'
import { ProductsSection } from '../features/home/components/ProductsSection'
import { ResearchCapabilitiesSection } from '../features/home/components/ResearchCapabilitiesSection'
import { ServicesSection } from '../features/home/components/ServicesSection'
import { TeamSection } from '../features/home/components/TeamSection'

/**
 * Primary home route composing all landing sections, CTA banner, and footer.
 */
export function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <AboutSection />
      <PillarsDnaSection />
      <ProductsSection />
      <GlobalPresenceSection />
      <ImpactSection />
      <ServicesSection />
      <ResearchCapabilitiesSection />
      <TeamSection />
      <CtaSection />
      <Footer />
    </PageLayout>
  )
}
