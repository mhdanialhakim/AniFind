import type { ApiResponse } from '@/lib/types'

/**
 * One result from `GET /anime?q=...` (Jikan Edge search).
 * A short item: enough for a result row, not the full detail object.
 */
export interface AnimeSearchResult {
  malId: number
  /** MyAnimeList page for this anime (the search response includes it). */
  url: string
  title: string
  imageUrl: string | null
  /** Shortened synopsis (the list page only has the first ~200 characters). */
  synopsis: string | null
  type: string | null
  score: number | null
  startDate: string | null
  endDate: string | null
  members: number | null
  episodes: number | null
  rating: string | null
}

export type AnimeSearchResponse = ApiResponse<AnimeSearchResult[]>
