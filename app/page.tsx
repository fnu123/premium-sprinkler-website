import { Hero } from '@/components/home/hero'
import { ServicesPreview } from '@/components/home/services-preview'
import { VideoSection } from '@/components/home/video-section'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { Reviews } from '@/components/home/reviews'
import { ServiceAreas } from '@/components/home/service-areas'
import { Faq } from '@/components/faq'
import { CtaBanner } from '@/components/cta-banner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <VideoSection />
      <WhyChooseUs />
      <Reviews />
      <ServiceAreas />
      <Faq />
      <CtaBanner />
    </>
  )
}
