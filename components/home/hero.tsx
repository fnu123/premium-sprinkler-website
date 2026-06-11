'use client'

import Link from 'next/link'
import { Phone, Star, ShieldCheck, MapPin, Clock, BadgeCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COMPANY } from '@/lib/site-data'

const HERO_VIDEO =
  'https://videos.pexels.com/video-files/2785536/2785536-uhd_2560_1440_25fps.mp4'

const badges = [
  { icon: ShieldCheck, label: 'Licensed Irrigation Professional' },
  { icon: MapPin, label: 'Locally Owned & Operated' },
  { icon: Clock, label: 'Fast Response' },
  { icon: BadgeCheck, label: 'Quality Workmanship' },
]

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      {/* Video background with image fallback */}
      <div className="absolute inset-0 -z-10">
        <video
          className="size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.png"
          aria-hidden="true"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        {/* Fallback image (shown when video fails / behind video) */}
        <img
          src="/hero-poster.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        {/* Dark overlay for readability in both modes */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-24 md:px-6">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            Trusted by Homeowners Across North Texas
          </div>

          <h1 className="font-heading text-balance text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Professional Sprinkler Repair &amp; Landscape Solutions You Can Trust
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/85">
            Serving homeowners and businesses throughout North Texas with expert
            irrigation, drainage, sprinkler repair, and landscape services.
          </p>
<div className="mt-8 flex flex-col gap-3 sm:flex-row">
  <Link href="/contact">
    <Button
      size="lg"
      className="h-12 px-7 text-base"
    >
      Request Quote
    </Button>
  </Link>

  <a href={COMPANY.phoneHref}>
    <Button
      size="lg"
      variant="outline"
      className="h-12 border-white/40 bg-white/10 px-7 text-base text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
    >
      <Phone className="size-4" />
      Call Now
    </Button>
  </a>
</div>


          <ul className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
            {badges.map((b) => (
              <li
                key={b.label}
                className="flex flex-col items-start gap-2 text-sm font-medium text-white/90"
              >
                <b.icon className="size-5 text-amber-400" />
                {b.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
