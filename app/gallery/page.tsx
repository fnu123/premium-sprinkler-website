import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { GalleryGrid } from '@/components/gallery/gallery-grid'
import { CtaBanner } from '@/components/cta-banner'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Browse our completed sprinkler, irrigation, drainage, and landscaping projects across North Texas.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Project Gallery"
        description="A look at the sprinkler, drainage, and landscaping projects we've completed for North Texas homeowners and businesses."
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <GalleryGrid />
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
