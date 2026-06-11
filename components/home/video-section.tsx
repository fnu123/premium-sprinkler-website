'use client'

import { Reveal } from '@/components/reveal'

export function VideoSection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Work
          </p>

          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            See Our Work In Action
          </h2>

          <p className="mt-4 text-pretty text-muted-foreground">
            Watch how our team transforms landscapes, repairs irrigation systems,
            and helps property owners protect their investments.
          </p>
        </Reveal>

        <Reveal className="mt-12 overflow-hidden rounded-3xl border border-border shadow-2xl">
          <video
            className="aspect-video w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls
            poster="/video-thumb.png"
          >
            {/* Put your own MP4 file in public/videos/sprinkler-demo.mp4 */}
<source
  src="/video/sprinkler.mp4"
  type="video/mp4"
/>
          </video>
        </Reveal>
      </div>
    </section>
  )
}
