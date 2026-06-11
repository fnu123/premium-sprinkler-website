import { cn } from '@/lib/utils'

export function PageHero({
  eyebrow,
  title,
  subtitle,
  description,
  className,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  description?: string
  className?: string
}) {
  const sub = subtitle ?? description
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-border bg-secondary',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold text-balance md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {sub && (
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {sub}
          </p>
        )}
      </div>
    </section>
  )
}
