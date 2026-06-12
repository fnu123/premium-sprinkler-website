'use client'

import { useState } from 'react'
import { Play, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function VideoSection() {
  const [open, setOpen] = useState(false)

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

<Reveal className="relative mt-12 overflow-hidden rounded-3xl border border-border">
  <video
    className="aspect-video w-full object-cover"
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
  >
    <source
      src="/videos/sprnkler2.mp4"
      type="video/mp4"
    />
  </video>
</Reveal>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            aria-label="Close video"
            onClick={() => setOpen(false)}
          >
            <X className="size-6" />
          </button>
          <div
            className="aspect-video w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
<video
  className="size-full object-cover"
  autoPlay
  muted
  loop
  playsInline
  poster="/video-thumb.png"
>
  <source
    src="/videos/sprnkler2.mp4"
    type="video/mp4"
  />
</video>
          </div>
        </div>
      )}
    </section>
  )
}
