import type { ApiErrorBody } from '@/lib/types'

/**
 * A tiny wrapper around fetch() for the Jikan Edge API.
 *
 * Why a wrapper instead of calling fetch() everywhere?
 * - One place for the base URL (read from .env)
 * - Non-2xx responses become an `ApiError` with a status code, so TanStack Query
 *   can decide whether to retry (it only sees thrown errors)
 * - Requests are spaced out to stay under the API's rate limit
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL

/**
 * Minimum gap between two requests.
 * Jikan Edge allows bursts of 30 requests per 10 s and 60 per minute,
 * so 200 ms (5/s) is safe for the short bursts this app makes.
 */
const MIN_REQUEST_GAP_MS = 200

export class ApiError extends Error {
  readonly status: number
  /** How long the server asked us to wait before retrying (from Retry-After), if it said. */
  readonly retryAfterMs?: number

  constructor(status: number, message: string, retryAfterMs?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.retryAfterMs = retryAfterMs
  }
}

// --- Simple request throttle -------------------------------------------------
// Each request waits until at least MIN_REQUEST_GAP_MS has passed since the
// previous one started. This keeps parallel requests (hero + recommendations)
// from bursting past the rate limit.
let nextAvailableSlot = 0

function waitForSlot(): Promise<void> {
  const now = Date.now()
  const startAt = Math.max(now, nextAvailableSlot)
  nextAvailableSlot = startAt + MIN_REQUEST_GAP_MS
  const delay = startAt - now
  return delay > 0
    ? new Promise((resolve) => setTimeout(resolve, delay))
    : Promise.resolve()
}

/** Read `Retry-After: 10` (seconds) into milliseconds. */
function parseRetryAfter(response: Response): number | undefined {
  const seconds = Number(response.headers.get('Retry-After'))
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : undefined
}

/** Turn a failed response into an ApiError, using the API's own message when it sent one. */
async function toApiError(response: Response): Promise<ApiError> {
  let message =
    response.status === 429
      ? 'Too many requests. The API is rate limited, please wait a moment.'
      : `Request failed with status ${response.status}.`

  try {
    const body = (await response.json()) as ApiErrorBody
    if (body.error?.message) message = body.error.message
  } catch {
    // Body wasn't JSON: keep the generic message.
  }

  return new ApiError(response.status, message, parseRetryAfter(response))
}

type QueryParams = Record<string, string | number | boolean | undefined>

/**
 * GET an API endpoint and return the parsed JSON, typed as T.
 * @example apiGet<ApiResponse<AnimeListItem[]>>('/top/anime', { page: 1 })
 */
export async function apiGet<T>(
  path: string,
  params: QueryParams = {},
  signal?: AbortSignal,
): Promise<T> {
  if (!BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not set. Copy .env.example to .env.')
  }

  const url = new URL(`${BASE_URL}${path}`)
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value))
  }

  await waitForSlot()

  let response: Response
  try {
    response = await fetch(url, { signal })
  } catch (error) {
    // Aborts are expected (TanStack Query cancels queries) - pass them through.
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    // Status 0 = network error (offline, blocked, CORS...). Retryable.
    throw new ApiError(0, 'Network error: could not reach the anime database.')
  }

  if (!response.ok) throw await toApiError(response)

  return (await response.json()) as T
}
