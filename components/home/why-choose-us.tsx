import {
  Award,
  ShieldCheck,
  Clock,
  DollarSign,
  Gem,
  ThumbsUp,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const benefits = [
  {
    icon: Award,
    title: 'Experienced Professionals',
    text: 'Years of hands-on expertise serving North Texas homeowners and businesses.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed Irrigation Expertise',
    text: 'Fully licensed irrigation professional. Work done right and to code.',
  },
  {
    icon: Clock,
    title: 'Reliable Service',
    text: 'We show up on time and respond fast when you need us most.',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    text: 'Honest, up-front quotes with no surprises or hidden fees.',
  },
  {
    icon: Gem,
    title: 'Quality Materials',
    text: 'We use durable, trusted products built to last in Texas conditions.',
  },
  {
    icon: ThumbsUp,
    title: 'Customer Satisfaction',
    text: 'Long-term relationships built on quality work and trust.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why Choose Us
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            The North Texas Difference
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            We focus on quality workmanship, honest recommendations, and
            long-term customer relationships.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal as="article" key={b.title} delay={(i % 3) * 80}>
              <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
                  <b.icon className="size-6 text-primary" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {b.text}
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
