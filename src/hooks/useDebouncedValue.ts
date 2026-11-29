import { useEffect, useState } from 'react'

/**
 * Returns `value`, but only after it has stopped changing for `delayMs`.
 *
 * Typing "naruto" changes the input 6 times; the debounced value changes
 * once, ~400 ms after the last key press. Use it for things that are
 * expensive to redo on every keystroke, like API requests.
 *
 * How it works: every change schedules a timer. If the value changes again
 * before the timer fires, the effect's cleanup cancels the old timer.
 */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return debounced
}
