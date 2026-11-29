import { useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { fetchTopAnime } from '@/features/top-anime/api/fetchTopAnime'
import type { RankedAnime, TopAnimeFilter } from '@/features/top-anime/types'

/**
 * Load this many pages (50 anime each) automatically while scrolling.
 * After that the user clicks "Load more". Without a limit, the list (thousands
 * of pages) would keep growing and the footer could never be reached.
 */
export const AUTO_LOAD_PAGES = 3

/**
 * One MyAnimeList ranking, loaded page by page.
 * Each filter has its own `queryKey`, so each tab has its own cache:
 * switching back to a tab you already opened is instant.
 */
export function useTopAnime(filter: TopAnimeFilter | null) {
  const query = useInfiniteQuery({
    queryKey: ['anime', 'top', { filter }],
    queryFn: ({ pageParam, signal }) => fetchTopAnime(pageParam, filter, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.meta.pagination?.hasNextPage ? lastPageParam + 1 : undefined,
  })

  // Flatten the pages into one list, adding each anime's rank.
  // Rank = position in the whole ranking: page 2 starts at #51.
  // Rankings can shift between page requests, so skip anime we already have.
  const items = useMemo(() => {
    const seen = new Set<number>()
    const list: RankedAnime[] = []
    let rank = 0
    for (const page of query.data?.pages ?? []) {
      for (const item of page.data) {
        rank += 1
        if (seen.has(item.malId)) continue
        seen.add(item.malId)
        list.push({ ...item, rank })
      }
    }
    return list
  }, [query.data])

  return { ...query, items, pagesLoaded: query.data?.pages.length ?? 0 }
}
