import Link from 'next/link'
import { Phone, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'
import { COMPANY } from '@/lib/site-data'

export function Intro() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <Reveal>
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-primary text-primary" />
              ))}
            </div>
            Serving North Texas Since {COMPANY.established}
          </div>
          <h1 className="font-heading text-balance text-4xl font-bold leading-[1.08] md:text-5xl lg:text-6xl">
            Professional Sprinkler Repair, Irrigation &amp; Landscape Solutions
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg italic leading-relaxed text-primary">
            &ldquo;{COMPANY.tagline}&rdquo;
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Established in {COMPANY.established}, Advanced Sprinkler Repair, Design
            &amp; Install has provided North Texas homeowners and businesses with
            expert irrigation, drainage, sprinkler repair, and landscaping
            services — built on quality workmanship and honest recommendations.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
<Link href="/contact">
  <Button
    size="lg"
    className="h-12 px-7 text-base"
  >
    Request Free Estimate
  </Button>
</Link>

<a href={COMPANY.phoneHref}>
  <Button
    size="lg"
    variant="outline"
    className="h-12 bg-transparent px-7 text-base"
  >
    <Phone className="size-4" />
    {COMPANY.phone}
  </Button>
</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
