import { useState } from 'react'

import { HeroBackground } from '@/features/hero/components/HeroBackground'
import { HeroContent } from '@/features/hero/components/HeroContent'
import { HeroControls } from '@/features/hero/components/HeroControls'
import { HeroPoster } from '@/features/hero/components/HeroPoster'
import { HeroThumbnails } from '@/features/hero/components/HeroThumbnails'
import { TrailerDialog } from '@/features/hero/components/TrailerDialog'
import { useHeroSlider } from '@/features/hero/hooks/useHeroSlider'
import type { Anime } from '@/features/hero/types'
import { getDisplayTitle, getTrailerEmbedUrl } from '@/features/hero/utils'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface HeroSliderProps {
  animeList: Anime[]
}

/** Time each slide stays before auto-advancing. */
const AUTOPLAY_MS = 8000

/**
 * Owns the hero's interactive state and passes pieces down as props.
 * "Lifting state up": the active slide lives here because the background,
 * content, thumbnails and controls all need to agree on it.
 */
export function HeroSlider({ animeList }: HeroSliderProps) {
  const { activeIndex, goTo, next, prev } = useHeroSlider(animeList.length)
  const [isHovered, setIsHovered] = useState(false)
  const [isTrailerOpen, setIsTrailerOpen] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  // Derived values: computed from props/state on each render, no extra state needed.
  const activeAnime = animeList[activeIndex]
  const trailerUrl = getTrailerEmbedUrl(activeAnime.trailer)
  const autoplayEnabled = !prefersReducedMotion && animeList.length > 1
  const isPaused = isHovered || isTrailerOpen

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Popular anime this season"
      className="relative isolate flex min-h-svh flex-col overflow-clip"
    >
      <HeroBackground animeList={animeList} activeIndex={activeIndex} />

      <div
        className="mx-auto grid w-full max-w-7xl flex-1 gap-10 px-6 pt-32 pb-10 sm:pb-14 lg:grid-cols-2 lg:gap-12 lg:pt-28"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* `key` makes React treat each anime as a new element, replaying the fade-in */}
        <HeroContent
          key={activeAnime.malId}
          anime={activeAnime}
          position={activeIndex + 1}
          hasTrailer={trailerUrl !== null}
          onPlayTrailer={() => setIsTrailerOpen(true)}
          className="lg:self-center"
        />

        {/* Right column: sharp poster centered in the free space (large screens
            only), thumbnails + controls pinned to the bottom */}
        <div className="flex min-w-0 flex-col gap-8 lg:justify-between">
          {/* flex-1 makes this wrapper take all leftover height, so centering
              puts the poster in the middle of the gap instead of a corner */}
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <HeroPoster key={activeAnime.malId} anime={activeAnime} />
          </div>
          <div className="flex flex-col gap-6">
            <HeroThumbnails
              animeList={animeList}
              activeIndex={activeIndex}
              onSelect={goTo}
            />
            <HeroControls
              activeIndex={activeIndex}
              total={animeList.length}
              onPrev={prev}
              onNext={next}
              autoplay={autoplayEnabled}
              autoplayMs={AUTOPLAY_MS}
              paused={isPaused}
            />
          </div>
        </div>
      </div>

      {/* Screen readers hear which slide is showing when it changes */}
      <p className="sr-only" aria-live={isPaused || !autoplayEnabled ? 'polite' : 'off'}>
        Slide {activeIndex + 1} of {animeList.length}: {getDisplayTitle(activeAnime)}
      </p>

      {trailerUrl && (
        <TrailerDialog
          open={isTrailerOpen}
          onOpenChange={setIsTrailerOpen}
          title={getDisplayTitle(activeAnime)}
          embedUrl={trailerUrl}
        />
      )}
    </section>
  )
}
