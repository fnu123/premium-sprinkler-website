'use client'

const HERO_VIDEO = '/videos/landingVideo.mp4'

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero-poster.png"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="mx-auto max-w-5xl px-6 text-center text-white">
          <h1 className="text-5xl font-bold md:text-7xl">
            Professional Sprinkler Repair & Landscape Solutions
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/90 md:text-xl">
            Serving homeowners and businesses throughout North Texas with expert
            irrigation, drainage, sprinkler repair, and landscape services.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="rounded-full bg-primary px-8 py-4 font-semibold text-white transition hover:scale-105"
            >
              Request Free Quote
            </a>

            <a
              href="tel:9728813335"
              className="rounded-full border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}