import type { AnimeSearchResponse } from '@/features/search/types'
import { apiGet } from '@/lib/api-client'

/**
 * GET /anime?q=...&page=N: search anime by title, 50 results per page.
 *
 * `order_by=members` + `sort=desc` puts well-known shows first, so typing
 * "one" shows One Piece and One Punch Man before obscure specials.
 * Note: the API returns a 400 when `q` is empty, so callers must not
 * call this with an empty query (useAnimeSearch guards that).
 */
export function searchAnime(
  query: string,
  page: number,
  signal?: AbortSignal,
): Promise<AnimeSearchResponse> {
  return apiGet<AnimeSearchResponse>(
    '/anime',
    { q: query, page, order_by: 'members', sort: 'desc' },
    signal,
  )
}
