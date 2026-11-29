import { useQuery } from '@tanstack/react-query'

import { fetchFeaturedAnime } from '@/features/hero/api/fetchFeaturedAnime'

/**
 * Custom hook that loads this season's most popular anime (with details)
 * using TanStack Query.
 *
 * useQuery handles the request lifecycle for us and returns states we can render:
 * - isPending: no data yet (first load)  -> show a skeleton
 * - isError:   the request failed         -> show an error + `refetch()` to retry
 * - data:      the result, cached by `queryKey`
 *
 * Any component calling useFeaturedAnime(5) shares ONE cached result,
 * because the queryKey is the same.
 */
export function useFeaturedAnime(count = 5) {
  return useQuery({
    queryKey: ['anime', 'featured', 'season-now', { count }],
    // TanStack Query passes an AbortSignal so it can cancel unused requests.
    queryFn: ({ signal }) => fetchFeaturedAnime(count, signal),
  })
}
