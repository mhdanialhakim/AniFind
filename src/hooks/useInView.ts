import { useEffect, useRef } from 'react'

interface UseInViewOptions {
  /** Only watch while true (e.g. "there is a next page and we're not already loading"). */
  enabled?: boolean
  /** Grow the visible area, so `onVisible` fires a bit *before* the element appears. */
  rootMargin?: string
}

/**
 * Calls `onVisible` when the returned ref's element scrolls into view.
 * Used for lazy loading: put an empty element at the end of a list and load
 * the next page when it becomes visible.
 *
 * IntersectionObserver is a browser API that tells us when an element enters
 * or leaves the screen, without listening to every scroll event.
 * When `enabled` flips back to true (after a page finished loading), a new
 * observer is created; it reports right away if the element is still in view,
 * so short pages keep loading until the screen is filled.
 */
export function useInView<T extends Element>(
  onVisible: () => void,
  { enabled = true, rootMargin = '200px' }: UseInViewOptions = {},
) {
  const ref = useRef<T>(null)

  // Keep the latest callback in a ref, so a new function on every render
  // doesn't tear down and recreate the observer.
  const callbackRef = useRef(onVisible)
  useEffect(() => {
    callbackRef.current = onVisible
  }, [onVisible])

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) callbackRef.current()
      },
      { rootMargin },
    )
    observer.observe(element)
    // Cleanup: stop observing when the effect re-runs or the component unmounts.
    return () => observer.disconnect()
  }, [enabled, rootMargin])

  return ref
}
