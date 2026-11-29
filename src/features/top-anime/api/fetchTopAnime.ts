import type { AnimeListItem } from '@/features/hero/types'
import type { TopAnimeFilter } from '@/features/top-anime/types'
import { apiGet } from '@/lib/api-client'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /top/anime?page=N[&filter=...]: one page (50 anime) of a MyAnimeList ranking.
 * `filter: undefined` is dropped from the URL by apiGet, giving the overall ranking.
 */
export function fetchTopAnime(
  page: number,
  filter: TopAnimeFilter | null,
  signal?: AbortSignal,
): Promise<ApiResponse<AnimeListItem[]>> {
  return apiGet<ApiResponse<AnimeListItem[]>>(
    '/top/anime',
    { page, filter: filter ?? undefined },
    signal,
  )
}
