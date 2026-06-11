import Link from 'next/link'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COMPANY } from '@/lib/site-data'

export function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src="/cta-bg.png"
          alt=""
          aria-hidden="true"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-6 md:py-24">
        <h2 className="font-heading text-3xl font-bold text-balance text-primary-foreground md:text-4xl lg:text-5xl">
          Ready to Protect &amp; Beautify Your Property?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-primary-foreground/85">
          Get a free, no-obligation quote from a licensed irrigation professional
          serving all of North Texas.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="h-12 px-7 text-base"
            >
              Request Free Quote
            </Button>
          </Link>

          <a href={COMPANY.phoneHref}>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-primary-foreground/40 bg-transparent px-7 text-base text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <Phone className="size-4" />
              {COMPANY.phone}
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
