import { MapPin } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SERVICE_AREAS } from '@/lib/site-data'

export function ServiceAreas() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Service Areas
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            Proudly Serving North Texas
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            We bring expert irrigation, drainage, and landscaping services to
            communities throughout the region.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {SERVICE_AREAS.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
            >
              <MapPin className="size-4 text-primary" />
              {area}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
