import { fetchAnimeById } from '@/features/hero/api/fetchAnimeById'
import type { Anime, AnimeListItem } from '@/features/hero/types'
import { apiGet } from '@/lib/api-client'
import type { ApiResponse } from '@/lib/types'

/**
 * Loads this season's `count` most popular anime with full details, for the hero.
 *
 * API functions are plain async functions: no React here.
 * That keeps them easy to test and reuse; hooks add the React part.
 *
 * GET /seasons/now returns the whole season (~200 short items, no synopsis
 * or trailer), so we take two steps:
 *   1. GET /seasons/now         -> pick the `count` most popular new shows
 *   2. GET /anime/{id} for each -> full details, fetched in parallel
 * The server caches both for hours, so these extra requests are cheap.
 */
export async function fetchFeaturedAnime(
  count: number,
  signal?: AbortSignal,
): Promise<Anime[]> {
  const season = await apiGet<ApiResponse<AnimeListItem[]>>('/seasons/now', {}, signal)
  const ids = pickMostPopular(season.data, count).map((item) => item.malId)

  // Promise.all runs the requests together and keeps the original (popularity) order.
  return Promise.all(ids.map((id) => fetchAnimeById(id, signal)))
}

/**
 * The `count` most popular anime (by MAL members), preferring shows that
 * started this season. Long-runners carried over from earlier seasons
 * (e.g. One Piece) are only used to fill up if there aren't enough new ones.
 */
function pickMostPopular(items: AnimeListItem[], count: number): AnimeListItem[] {
  // Copy before sorting: .sort() changes the array it's called on.
  const byMembers = [...items].sort((a, b) => (b.members ?? 0) - (a.members ?? 0))
  const newThisSeason = byMembers.filter((item) => !item.continuing)
  const carriedOver = byMembers.filter((item) => item.continuing)
  return [...newThisSeason, ...carriedOver].slice(0, count)
}
