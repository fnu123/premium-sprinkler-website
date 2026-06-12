import { ShieldCheck } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { TRUST_SIGNALS } from '@/lib/site-data'

export function TrustSignals() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Trusted &amp; Verified
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            A Reputation Built Since 1981
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Four decades of trusted service, licensed expertise, and top ratings
            across the platforms homeowners rely on.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_SIGNALS.map((signal, i) => (
            <Reveal as="article" key={signal.label} delay={(i % 3) * 80}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold">
                    {signal.label}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {signal.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
