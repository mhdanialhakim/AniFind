/**
 * Types shared by every Jikan Edge endpoint.
 * Docs: https://jikan.lucashdo.com/docs
 *
 * Every successful response looks like `{ data: ..., meta: {...} }`.
 * Fields are camelCase, and missing values come back as `null`.
 */

/** Pagination info, present on list endpoints. */
export interface ApiPagination {
  page: number
  /** Items per page (set by the server; Edge doesn't accept a `limit` param here). */
  limit: number
  /** Items on this page. */
  count: number
  /** Total items, usually unknown (null). */
  total: number | null
  hasNextPage: boolean
}

/** Info about how the server produced the response. */
export interface ApiMeta {
  /** True when served from Jikan Edge's own cache. */
  cached: boolean
  stale: boolean
  refreshFailed: boolean
  fetchedAt: string
  pagination?: ApiPagination
}

/** The `{ data, meta }` envelope every response uses. */
export interface ApiResponse<T> {
  data: T
  meta: ApiMeta
}

/** Error body: `{ error: { code, message, requestId } }`. */
export interface ApiErrorBody {
  error?: {
    code?: string
    message?: string
    requestId?: string
  }
}
