import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock, BadgeCheck } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ContactForm } from '@/components/contact/contact-form'
import { COMPANY } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Advanced Sprinkler Repair, Design & Install for a free estimate. Call 972-881-3335 or request a quote online. Serving Farmersville and North Texas.',
}

const details = [
  {
    icon: Phone,
    label: 'Phone',
    value: COMPANY.phone,
    href: COMPANY.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
  {
    icon: MapPin,
    label: 'Address',
    value: `${COMPANY.address.street}, ${COMPANY.address.city}`,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: COMPANY.hours,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Request Your Free Estimate"
        description="Have a question or ready to start a project? Call us or fill out the form and we'll get right back to you."
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1fr_1.3fr]">
          {/* Info */}
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-foreground text-balance">
              Let's talk about your project
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We provide free, no-obligation estimates throughout North Texas. Reach out
              and a member of our team will respond promptly.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground">
              <BadgeCheck className="h-4 w-4 text-primary" />
              Licensed Irrigator #{COMPANY.license}
            </div>

            <ul className="mt-8 space-y-5">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{d.label}</p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="text-muted-foreground transition-colors hover:text-primary"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Form */}
          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-border">
        <div className="relative h-[420px] w-full overflow-hidden bg-muted">
          <iframe
            title="Map of our service area in Farmersville, North Texas"
            src="https://www.google.com/maps?q=Farmersville,TX&output=embed"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  )
}
