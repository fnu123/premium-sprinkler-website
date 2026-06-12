import { UserRound } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { TEAM } from '@/lib/site-data'

export function Team() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Meet the Team
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
            The People Behind the Work
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Experienced, licensed professionals dedicated to quality on every
            project across North Texas.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <Reveal as="article" key={member.name} delay={(i % 3) * 80}>
              <div className="flex h-full flex-col items-center rounded-3xl border border-border bg-card p-8 text-center">
                <span className="flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <UserRound className="size-9" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-primary">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
