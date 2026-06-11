'use client'

import { useRef } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'
import { REVIEWS } from '@/lib/site-data'

function Stars() {
  return (
    <div className="flex" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  )
}

export function Reviews() {
  const scroller = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: number) => {
    const el = scroller.current
    if (!el) return
    const amount = el.clientWidth * 0.9
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="flex flex-col items-center text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Customer Reviews
          </p>

          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            What Our Customers Say
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <div className="flex flex-col items-center">
              <span className="font-heading text-3xl font-bold text-primary">
                4.9/5
              </span>
              <Stars />
              <span className="mt-1 text-xs text-muted-foreground">
                Customer Rating
              </span>
            </div>

            <div className="h-12 w-px bg-border" />

            <div className="flex flex-col items-center">
              <span className="font-heading text-3xl font-bold text-primary">
                100+
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                Satisfied Customers
              </span>
            </div>

            <div className="h-12 w-px bg-border" />

            <div className="flex flex-col items-center">
              <span className="font-heading text-3xl font-bold text-primary">
                North Texas
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                Trusted Across the Region
              </span>
            </div>
          </div>
        </Reveal>

        <div
          ref={scroller}
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-border bg-card p-6 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <Quote className="size-7 text-primary/20" />
              </div>

              <p className="mt-4 flex-1 text-pretty leading-relaxed text-card-foreground">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="mt-5 border-t border-border pt-4">
                <p className="font-semibold">{review.name}</p>
                <p className="text-sm text-muted-foreground">
                  {review.city}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            aria-label="Previous reviews"
            onClick={() => scrollBy(-1)}
          >
            <ChevronLeft className="size-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            aria-label="Next reviews"
            onClick={() => scrollBy(1)}
          >
            <ChevronRight className="size-5" />
          </Button>

          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2"
          >
            <Button>
              Leave a Review
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
