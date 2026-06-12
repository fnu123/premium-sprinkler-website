import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import { ServicesPreview } from '@/components/home/services-preview'
import { ServiceCategories } from '@/components/home/service-categories'
import { VideoSection } from '@/components/home/video-section'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { Team } from '@/components/home/team'
import { TrustSignals } from '@/components/home/trust-signals'
import { Reviews } from '@/components/home/reviews'
import { ServiceAreas } from '@/components/home/service-areas'
import { EstimateRequest } from '@/components/home/estimate-request'
import { Faq } from '@/components/faq'
import { CtaBanner } from '@/components/cta-banner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesPreview />
      <ServiceCategories />
      <VideoSection />
      <WhyChooseUs />
      <Team />
      <TrustSignals />
      <Reviews />
      <ServiceAreas />
      <EstimateRequest />
      <Faq />
      <CtaBanner />
    </>
  )
}
