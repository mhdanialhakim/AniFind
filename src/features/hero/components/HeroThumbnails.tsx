import { useEffect, useState } from 'react'

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import type { Anime } from '@/features/hero/types'
import { getDisplayTitle, getHeroPoster } from '@/features/hero/utils'

interface HeroThumbnailsProps {
  animeList: Anime[]
  activeIndex: number
  /** Called with the slide index the user picked. */
  onSelect: (index: number) => void
}

/**
 * Glass cards for the upcoming slides, in "up next" order.
 * Uses the shadcn Carousel (Embla), so the row can be swiped on touch screens.
 */
export function HeroThumbnails({
  animeList,
  activeIndex,
  onSelect,
}: HeroThumbnailsProps) {
  // Embla's API object arrives after the carousel mounts, so we keep it in state.
  const [api, setApi] = useState<CarouselApi>()

  // The slides after the active one, wrapping around: active=3 of 5 -> 4, 0, 1, 2.
  const upcoming = Array.from({ length: animeList.length - 1 }, (_, offset) => {
    const index = (activeIndex + 1 + offset) % animeList.length
    return { anime: animeList[index], index }
  })

  // Effect: when the featured slide changes, scroll the row back to its start,
  // so the next anime is always the first card you see.
  useEffect(() => {
    api?.scrollTo(0)
  }, [api, activeIndex])

  if (upcoming.length === 0) return null

  return (
    <Carousel
      setApi={setApi}
      opts={{ align: 'start', dragFree: true, containScroll: 'trimSnaps' }}
      aria-label="Up next"
      className="w-full"
    >
      <CarouselContent className="-ml-3 py-1">
        {upcoming.map(({ anime, index }) => (
          // Phones: fixed-width cards that peek off the edge (hinting "swipe me").
          // Large screens: each card takes 1/4 of the row, so all four always fit.
          <CarouselItem key={anime.malId} className="basis-auto pl-3 lg:basis-1/4">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Show ${getDisplayTitle(anime)}`}
              className="group relative block aspect-3/4 w-32 overflow-hidden rounded-2xl glass p-0 transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none sm:w-36 lg:w-full"
            >
              <img
                src={getHeroPoster(anime)}
                alt=""
                loading="lazy"
                draggable={false}
                className="size-full object-cover opacity-85 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/50 to-transparent p-3 pt-8 text-left">
                <span className="line-clamp-2 text-xs leading-snug font-semibold">
                  {getDisplayTitle(anime)}
                </span>
              </span>
            </button>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
