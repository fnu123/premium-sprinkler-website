import type { Metadata } from 'next'
import { Target, Heart, Award, Users, CheckCircle2 } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { Team } from '@/components/home/team'
import { CtaBanner } from '@/components/cta-banner'
import { COMPANY } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Advanced Sprinkler Repair, Design & Install — a locally owned North Texas irrigation and landscaping company built on quality workmanship and honest service.',
}

const values = [
  {
    icon: Award,
    title: 'Quality Workmanship',
    text: 'We do the job right the first time, using durable materials and proven methods.',
  },
  {
    icon: Heart,
    title: 'Honest Recommendations',
    text: 'We only recommend what you actually need — no upselling, ever.',
  },
  {
    icon: Users,
    title: 'Long-Term Relationships',
    text: 'Most of our work comes from referrals and repeat customers who trust us.',
  },
  {
    icon: Target,
    title: 'Local Expertise',
    text: 'We know North Texas soil, climate, and codes inside and out.',
  },
]

const whyPoints = [
  'Licensed irrigation professional',
  'Locally owned and operated',
  'Fast, reliable response times',
  'Transparent, up-front pricing',
  'Workmanship you can count on',
  'Full-service irrigation and landscaping',
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Advanced Sprinkler Repair, Design & Install"
        subtitle="A locally owned North Texas company built on quality workmanship, honest recommendations, and long-term customer relationships."
      />

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-border">
              <img
                src="/owner.png"
                alt={`${COMPANY.owner}, owner of Advanced Sprinkler Repair, Design & Install`}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Our Story
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl">
              Built on Trust, Driven by Quality
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Established in {COMPANY.established}, Advanced Sprinkler Repair,
                Design &amp; Install provides professional irrigation, sprinkler,
                drainage, and landscaping services throughout North Texas. For
                over four decades we have focused on quality workmanship, honest
                recommendations, and long-term customer relationships.
              </p>
              <p className="font-medium italic text-primary">
                &ldquo;{COMPANY.tagline}&rdquo;
              </p>
              <p>
                Founded and led by {COMPANY.owner}, a licensed irrigation
                professional, our company has earned the trust of homeowners and
                businesses across the region by showing up on time, doing the job
                right, and standing behind our work.
              </p>
              <p>
                Whether it&apos;s a quick sprinkler repair, a complex drainage
                project, or a complete landscape transformation, we treat every
                property like it&apos;s our own.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <dt className="font-heading text-2xl font-bold text-primary">
                  1981
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  Established
                </dd>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <dt className="font-heading text-2xl font-bold text-primary">
                  4.9/5
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  Avg. Rating
                </dd>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <dt className="font-heading text-2xl font-bold text-primary">
                  12+
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  Cities Served
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-3xl border border-border bg-card p-8">
                <Target className="size-8 text-primary" />
                <h3 className="mt-4 font-heading text-2xl font-bold">
                  Our Mission
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  To protect and beautify North Texas properties with reliable,
                  honest, and high-quality irrigation, drainage, and landscaping
                  services — building lasting relationships one project at a time.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-3xl border border-border bg-card p-8">
                <Award className="size-8 text-primary" />
                <h3 className="mt-4 font-heading text-2xl font-bold">
                  Our Experience
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  With years of hands-on expertise and a licensed irrigation
                  professional at the helm, we have the knowledge to solve
                  problems other companies can&apos;t — from stubborn leaks to
                  complex drainage challenges.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16 text-center">
            <h3 className="font-heading text-2xl font-bold md:text-3xl">
              Our Core Values
            </h3>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="article" key={v.title} delay={(i % 4) * 80}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <v.icon className="size-6" />
                  </span>
                  <h4 className="mt-5 font-heading text-lg font-bold">
                    {v.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Why Customers Choose Us
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl">
              A Partner You Can Rely On
            </h2>
          </Reveal>
          <Reveal className="mt-10">
            <ul className="grid gap-4 text-left sm:grid-cols-2">
              {whyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Team />

      <CtaBanner />
    </>
  )
}
