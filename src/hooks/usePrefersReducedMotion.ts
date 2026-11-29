import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(QUERY)
  mediaQuery.addEventListener('change', onChange)
  return () => mediaQuery.removeEventListener('change', onChange)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/**
 * Custom hook: returns `true` when the user asked their OS for less motion.
 *
 * React pattern: `useSyncExternalStore` lets a component read a value that
 * lives OUTSIDE React (here, a browser media query) and re-render when it
 * changes. A custom hook is just a function starting with `use` that wraps
 * other hooks so components can reuse the logic.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot)
}
