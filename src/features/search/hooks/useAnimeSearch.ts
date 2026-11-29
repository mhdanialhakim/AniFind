import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { searchAnime } from '@/features/search/api/searchAnime'
import type { AnimeSearchResult } from '@/features/search/types'

/** Don't search for 1–2 letters: the matches would be almost random. */
export const MIN_QUERY_LENGTH = 3

/**
 * Searches anime by title, 50 results per API page, loading more pages on demand.
 *
 * Pass the *debounced* query, so a request starts only once the user pauses typing.
 * - `enabled` stops the query from running for short (or empty) queries.
 * - Each query text gets its own cache entry (`queryKey` includes it), so going
 *   back to an earlier search is instant.
 * - When the key changes, TanStack Query aborts the old request via `signal`.
 * - `placeholderData: keepPreviousData` keeps the previous results on screen
 *   while the new ones load, so the list doesn't flash empty between searches.
 */
export function useAnimeSearch(query: string) {
  const q = query.trim()
  const isQueryLongEnough = q.length >= MIN_QUERY_LENGTH

  const result = useInfiniteQuery({
    queryKey: ['anime', 'search', { q }],
    queryFn: ({ pageParam, signal }) => searchAnime(q, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.meta.pagination?.hasNextPage ? lastPageParam + 1 : undefined,
    enabled: isQueryLongEnough,
    placeholderData: keepPreviousData,
  })

  // Flatten [[page1], [page2]] into one list; pages can overlap, so drop repeats.
  const items = useMemo(() => {
    const seen = new Set<number>()
    const list: AnimeSearchResult[] = []
    for (const page of result.data?.pages ?? []) {
      for (const item of page.data) {
        if (seen.has(item.malId)) continue
        seen.add(item.malId)
        list.push(item)
      }
    }
    return list
  }, [result.data])

  return { ...result, items, isQueryLongEnough }
}
