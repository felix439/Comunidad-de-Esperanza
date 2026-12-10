'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Photo } from '@/types'
import { cn } from '@/lib/utils'

/**
 * Carrusel nativo con scroll-snap: funciona con swipe, rueda, teclado y botones.
 * Sin autoplay (WCAG 2.2.2): la persona decide cuándo avanzar.
 */
export function GalleryCarousel({ photos }: { photos: Photo[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)
  const last = photos.length - 1

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { root: track, threshold: 0.6 },
    )
    slideRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [photos.length])

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current
      const slide = slideRefs.current[Math.min(Math.max(index, 0), last)]
      if (!track || !slide) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      track.scrollTo({
        left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
        behavior: reduce ? 'auto' : 'smooth',
      })
    },
    [last],
  )

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(active + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(active - 1)
    }
  }

  return (
    <div role="region" aria-roledescription="carrusel" aria-label="Fotos de la iglesia">
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label="Usa las flechas izquierda y derecha para cambiar de foto"
        className="scroll-hide relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 py-2 sm:gap-6 sm:px-6 lg:px-8"
      >
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            ref={(el) => {
              slideRefs.current[i] = el
            }}
            data-index={i}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${photos.length}`}
            className="w-[88%] shrink-0 snap-center sm:w-[70%] lg:w-[56%]"
          >
            <div
              className={cn(
                'overflow-hidden rounded-2xl border border-line bg-surface-2 transition-opacity duration-200',
                i === active ? 'opacity-100' : 'opacity-60',
              )}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 56vw, (min-width: 640px) 70vw, 88vw"
                priority={i === 0}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 max-w-[60ch]">
              <p className="t-h3">{photo.title}</p>
              <p className="mt-1 text-muted">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-muted" aria-live="polite">
          Foto {active + 1} de {photos.length}
        </p>

        <ul className="flex items-center" aria-label="Elegir foto">
          {photos.map((photo, i) => (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir a la foto ${i + 1}: ${photo.title}`}
                aria-current={i === active ? 'true' : undefined}
                className="group flex size-11 items-center justify-center"
              >
                <span
                  className={cn(
                    'block size-2.5 rounded-full border transition-colors duration-150',
                    i === active ? 'border-accent bg-accent' : 'border-muted bg-transparent group-hover:bg-muted',
                  )}
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Foto anterior"
            title="Foto anterior"
            className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-surface transition-colors duration-150 hover:border-[color-mix(in_srgb,var(--ink)_45%,transparent)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === last}
            aria-label="Foto siguiente"
            title="Foto siguiente"
            className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-surface transition-colors duration-150 hover:border-[color-mix(in_srgb,var(--ink)_45%,transparent)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
