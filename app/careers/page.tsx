import type { Metadata } from 'next'
import Link from 'next/link'
import {
  HeartHandshake,
  TrendingUp,
  ShieldCheck,
  CalendarDays,
  Truck,
  GraduationCap,
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { COMPANY } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join the Advanced Sprinkler team. We are hiring irrigation technicians, landscapers, and crew members in North Texas. Competitive pay and a team that feels like family.',
}

const benefits = [
  {
    icon: TrendingUp,
    title: 'Competitive Pay',
    detail: 'We pay well for skilled, dependable work and reward those who grow with us.',
  },
  {
    icon: GraduationCap,
    title: 'Paid Training',
    detail: 'Learn the trade and earn certifications with hands-on, on-the-job training.',
  },
  {
    icon: CalendarDays,
    title: 'Steady Schedule',
    detail: 'Year-round work with consistent hours and a healthy work-life balance.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured',
    detail: 'Work safely and professionally on a fully licensed and insured team.',
  },
  {
    icon: Truck,
    title: 'Quality Equipment',
    detail: 'Reliable trucks, tools, and gear so you can do your best work every day.',
  },
  {
    icon: HeartHandshake,
    title: 'Family Culture',
    detail: 'A locally owned company that treats every team member with respect.',
  },
]

const openings = [
  {
    title: 'Irrigation Technician',
    type: 'Full-Time',
    detail:
      'Diagnose and repair sprinkler systems, replace heads and valves, and ensure efficient coverage for our customers.',
  },
  {
    title: 'Landscape Crew Member',
    type: 'Full-Time',
    detail:
      'Install landscaping, sod, plantings, and hardscape features as part of our installation crews.',
  },
  {
    title: 'Drainage Installer',
    type: 'Full-Time',
    detail:
      'Build drainage systems and French drains to protect properties from standing water and erosion.',
  },
  {
    title: 'Crew Lead',
    type: 'Full-Time',
    detail:
      'Lead a crew, manage job sites, and ensure quality workmanship and great customer experiences.',
  },
]

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Your Career With Us"
        description="We're always looking for hardworking, dependable people who take pride in quality work. Join a locally owned team that values its people."
      />

      {/* Why work with us */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Why Work Here
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              A team that feels like family
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              When you join {COMPANY.shortName}, you become part of a crew that supports
              each other and takes pride in every job.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <b.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-card-foreground">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {b.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="border-t border-border bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Open Positions
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              Current openings
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {openings.map((job, i) => (
              <Reveal key={job.title} delay={i * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-xl font-semibold text-card-foreground">
                      {job.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {job.type}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {job.detail}
                  </p>
<Link href="#apply">
  <Button
    variant="outline"
    className="mt-5 w-fit"
  >
    Apply Now
  </Button>
</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="py-20 md:py-28 scroll-mt-24">
        <div className="mx-auto max-w-3xl px-4">
          <Reveal className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Apply
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              Tell us about yourself
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Fill out the form below or call us at{' '}
              <a href={COMPANY.phoneHref} className="font-semibold text-primary hover:underline">
                {COMPANY.phone}
              </a>
              . We'll get back to you soon.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <form className="mt-10 grid gap-5 rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" placeholder="John Smith" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="972-000-0000" required />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="you@email.com" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="position">Position</Label>
                  <Input id="position" name="position" placeholder="Irrigation Technician" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="experience">Experience</Label>
                <Textarea
                  id="experience"
                  name="experience"
                  rows={5}
                  placeholder="Tell us about your background and why you'd be a great fit."
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-fit">
                Submit Application
              </Button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
