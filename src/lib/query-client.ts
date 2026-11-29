import { QueryClient } from '@tanstack/react-query'

import { ApiError } from '@/lib/api-client'

const MAX_RETRIES = 3

/**
 * Retry only errors that might succeed next time:
 * - 429 Too Many Requests (rate limited)
 * - 5xx server errors
 * - 0 network errors
 * A 404 or 400 will fail the same way again, so don't retry those.
 */
function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_RETRIES) return false
  if (error instanceof ApiError) {
    return error.status === 429 || error.status === 0 || error.status >= 500
  }
  return false
}

/**
 * How long to wait before the next retry.
 * - If the server sent Retry-After (on a 429), wait exactly that long.
 * - Otherwise wait longer after each failure (exponential backoff): 1s, 2s, 4s.
 */
function retryDelay(attempt: number, error: unknown): number {
  if (error instanceof ApiError && error.retryAfterMs) {
    return Math.min(error.retryAfterMs, 60_000)
  }
  return Math.min(1000 * 2 ** attempt, 15_000)
}

/**
 * One QueryClient for the whole app (created once, outside React,
 * so it isn't recreated on every render). It owns the cache.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data counts as "fresh" for 10 minutes: no refetch while fresh.
      // Anime rankings barely change, and this saves our rate-limit budget.
      staleTime: 10 * 60 * 1000,
      // Keep unused data in memory for 30 minutes (e.g. after leaving a page).
      gcTime: 30 * 60 * 1000,
      retry: shouldRetry,
      retryDelay,
      // Don't refetch just because the user switched browser tabs.
      refetchOnWindowFocus: false,
    },
  },
})
