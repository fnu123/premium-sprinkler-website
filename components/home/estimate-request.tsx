import { Clock, Phone, ShieldCheck, ThumbsUp } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ContactForm } from '@/components/contact/contact-form'
import { COMPANY } from '@/lib/site-data'

const points = [
  { icon: ShieldCheck, text: 'Licensed irrigation professional' },
  { icon: ThumbsUp, text: 'No-obligation, free estimates' },
  { icon: Clock, text: 'Fast, reliable scheduling' },
]

export function EstimateRequest() {
  return (
    <section id="estimate" className="bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 md:px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Request a Free Estimate
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            Schedule Your Appointment Today
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Tell us about your project and a member of our team will reach out to
            schedule your free, no-obligation estimate. Serving homeowners and
            businesses throughout North Texas since {COMPANY.established}.
          </p>
          <ul className="mt-8 grid gap-4">
            {points.map((p) => (
              <li key={p.text} className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <p.icon className="size-5" />
                </span>
                <span className="font-medium">{p.text}</span>
              </li>
            ))}
          </ul>
          <a
            href={COMPANY.phoneHref}
            className="mt-8 inline-flex items-center gap-2 font-heading text-2xl font-bold text-primary"
          >
            <Phone className="size-6" />
            {COMPANY.phone}
          </a>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
