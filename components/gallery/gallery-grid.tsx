'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Reveal } from '@/components/reveal'

type Item = {
  src: string
  alt: string
  category: string
}

const ITEMS: Item[] = [
  { src: '/gallery/lawn-install.png', alt: 'Freshly installed green sod lawn in a Texas backyard', category: 'Landscaping' },
  { src: '/gallery/sprinkler-head.png', alt: 'Pop-up sprinkler head spraying water over a green lawn', category: 'Irrigation' },
  { src: '/gallery/french-drain.png', alt: 'French drain installation with gravel and perforated pipe', category: 'Drainage' },
  { src: '/gallery/landscape-design.png', alt: 'Landscaped front yard with stone borders and plant beds', category: 'Landscaping' },
  { src: '/gallery/outdoor-lighting.png', alt: 'Outdoor landscape lighting illuminating trees at dusk', category: 'Lighting' },
  { src: '/gallery/drainage-project.png', alt: 'Completed yard drainage project with healthy grass', category: 'Drainage' },
  { src: '/gallery/tree-install.png', alt: 'Newly planted trees and shrubs with fresh mulch', category: 'Landscaping' },
  { src: '/gallery/controller.png', alt: 'Technician adjusting a smart irrigation controller', category: 'Irrigation' },
]

const CATEGORIES = ['All', 'Irrigation', 'Drainage', 'Landscaping', 'Lighting']

export function GalleryGrid() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState<Item | null>(null)

  const filtered = filter === 'All' ? ITEMS : ITEMS.filter((i) => i.category === filter)

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              filter === c
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-card text-muted-foreground hover:text-foreground'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, i) => (
          <Reveal key={item.src} delay={(i % 4) * 60}>
            <button
              type="button"
              onClick={() => setActive(item)}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-border bg-muted"
            >
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-3 text-left text-xs font-semibold text-background opacity-0 transition-opacity group-hover:opacity-100">
                {item.category}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src || "/placeholder.svg"}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
