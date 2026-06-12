import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SERVICE_CATEGORIES } from '@/lib/site-data'

export function ServiceCategories() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Full-Service Capabilities
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            Everything Your Property Needs
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            From complete landscape transformations to precision irrigation and
            drainage, we handle every part of your outdoor investment.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((category, i) => (
            <Reveal as="article" key={category.title} delay={(i % 3) * 100}>
              <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-8">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <category.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold">
                  {category.title}
                </h3>
                <ul className="mt-5 grid gap-2.5">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
