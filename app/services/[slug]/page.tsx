import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, Phone, ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { CtaBanner } from '@/components/cta-banner'
import { Button } from '@/components/ui/button'
import { SERVICES, COMPANY } from '@/lib/site-data'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) return { title: 'Service Not Found' }
  return {
    title: service.title,
    description: service.short,
  }
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) notFound()

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} description={service.short} />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1.6fr_1fr]">
          {/* Main content */}
          <div>
            <Reveal>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <service.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-bold text-foreground text-balance">
                Overview
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {service.overview}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h3 className="mt-12 font-serif text-2xl font-bold text-foreground">
                What you get
              </h3>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-muted-foreground leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <h3 className="mt-12 font-serif text-2xl font-bold text-foreground">
                Our process
              </h3>
              <ol className="mt-6 space-y-5">
                {service.process.map((p, i) => (
                  <li key={p.step} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-sm font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{p.step}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {p.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={100}>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-serif text-xl font-bold text-card-foreground">
                  Request this service
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Get a free, no-obligation estimate. Licensed irrigator
                  {' '}#{COMPANY.license}.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Button size="lg" render={<Link href="/contact" />}>
                    Get a Free Quote
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    render={<a href={COMPANY.phoneHref} />}
                  >
                    <Phone className="h-4 w-4" />
                    {COMPANY.phone}
                  </Button>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-border bg-card p-6">
                <h3 className="font-serif text-lg font-bold text-card-foreground">
                  Related services
                </h3>
                <ul className="mt-4 space-y-1">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/services/${r.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
                      >
                        <span className="flex items-center gap-2.5">
                          <r.icon className="h-4 w-4 text-primary" />
                          {r.title}
                        </span>
                        <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
