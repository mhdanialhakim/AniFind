import { useCallback, useState } from 'react'

/**
 * Custom hook holding the slider's state: which slide is active, and how to change it.
 *
 * Keeping this logic in a hook (instead of inside the component) means the
 * component only deals with layout, and the hook can be reused for other sliders.
 *
 * Autoplay is NOT here: the progress bar's CSS animation calls `next()` when it
 * finishes (see HeroProgress), so the bar and the slide change can never drift apart.
 */
export function useHeroSlider(count: number) {
  // State: the index of the featured slide. Changing it re-renders the hero.
  const [activeIndex, setActiveIndex] = useState(0)

  // Wrap around at both ends: after the last slide comes the first.
  // useCallback keeps the same function between renders, so child components
  // receiving it as a prop don't see a "new" function every time.
  const goTo = useCallback(
    (index: number) => setActiveIndex(((index % count) + count) % count),
    [count],
  )
  // The "updater" form (current => ...) always uses the latest state value.
  const next = useCallback(
    () => setActiveIndex((current) => (current + 1) % count),
    [count],
  )
  const prev = useCallback(
    () => setActiveIndex((current) => (current - 1 + count) % count),
    [count],
  )

  return { activeIndex, goTo, next, prev }
}
