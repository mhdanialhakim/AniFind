import { useInfiniteQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'

import { fetchRecommendations } from '@/features/recommendations/api/fetchRecommendations'
import {
  type AnimeRecommendation,
  getRecommendationId,
} from '@/features/recommendations/types'

/** How many cards to reveal per "Load more" click. */
const PAGE_SIZE = 12

/**
 * Loads community recommendations with "Load more" pagination.
 *
 * Two layers:
 * 1. useInfiniteQuery fetches API pages (page 1, 2, 3...) and caches them all.
 * 2. The API returns 100 items per page, so we reveal them 12 at a time
 *    (`visibleCount` state) and only fetch the next API page when we run out.
 *    This keeps the page light AND saves requests against the rate limit.
 */
export function useRecommendations() {
  const query = useInfiniteQuery({
    queryKey: ['recommendations', 'anime'],
    queryFn: ({ pageParam, signal }) => fetchRecommendations(pageParam, signal),
    initialPageParam: 1,
    // Return the next page number, or undefined to say "there are no more pages".
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.meta.pagination?.hasNextPage ? lastPageParam + 1 : undefined,
  })

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // useMemo: only recompute when the fetched pages change, not on every render.
  // Flattens [[page1 items], [page2 items]] into one list, and drops duplicates
  // (the same anime pair can be recommended by several users).
  const allItems = useMemo(() => {
    const seen = new Set<string>()
    const items: AnimeRecommendation[] = []
    for (const page of query.data?.pages ?? []) {
      for (const item of page.data) {
        const id = getRecommendationId(item)
        if (seen.has(id)) continue
        seen.add(id)
        items.push(item)
      }
    }
    return items
  }, [query.data])

  const visibleItems = allItems.slice(0, visibleCount)
  const hasHiddenItems = allItems.length > visibleCount

  function loadMore() {
    setVisibleCount((count) => count + PAGE_SIZE)
    // Fetch the next API page once the cached items are almost all shown.
    if (
      allItems.length < visibleCount + PAGE_SIZE * 2 &&
      query.hasNextPage &&
      !query.isFetchingNextPage
    ) {
      void query.fetchNextPage()
    }
  }

  return {
    ...query,
    items: visibleItems,
    canLoadMore: hasHiddenItems || query.hasNextPage,
    loadMore,
  }
}
