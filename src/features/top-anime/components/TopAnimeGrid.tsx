import { Loader2 } from 'lucide-react'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Button } from '@/components/ui/button'
import { TopAnimeCard } from '@/features/top-anime/components/TopAnimeCard'
import { TopAnimeSkeleton } from '@/features/top-anime/components/TopAnimeSkeleton'
import { AUTO_LOAD_PAGES, useTopAnime } from '@/features/top-anime/hooks/useTopAnime'
import type { TopAnimeFilter } from '@/features/top-anime/types'
import { useInView } from '@/hooks/useInView'

const GRID_CLASSES =
  'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5'

/** The ranking grid for one filter, with loading / error / empty states. */
export function TopAnimeGrid({ filter }: { filter: TopAnimeFilter | null }) {
  const topAnime = useTopAnime(filter)

  if (topAnime.isPending) {
    return (
      <ul className={GRID_CLASSES} aria-busy="true" aria-label="Loading top anime">
        <TopAnimeSkeleton />
      </ul>
    )
  }

  if (topAnime.isError && topAnime.items.length === 0) {
    return (
      <ErrorState
        title="Couldn't load the ranking"
        message={topAnime.error.message}
        onRetry={() => void topAnime.refetch()}
        isRetrying={topAnime.isRefetching}
      />
    )
  }

  if (topAnime.items.length === 0) {
    return <EmptyState title="Nothing ranked yet" message="Try another tab." />
  }

  return (
    <>
      <ul className={GRID_CLASSES}>
        {topAnime.items.map((anime) => (
          <TopAnimeCard key={anime.malId} anime={anime} />
        ))}
        {topAnime.isFetchingNextPage && <TopAnimeSkeleton count={5} />}
      </ul>
      <GridFooter topAnime={topAnime} />
    </>
  )
}

/**
 * Below the grid: loads the next page automatically for the first
 * AUTO_LOAD_PAGES pages (when this footer scrolls into view), then
 * switches to a "Load more" button.
 */
function GridFooter({ topAnime }: { topAnime: ReturnType<typeof useTopAnime> }) {
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } =
    topAnime
  const autoLoad = topAnime.pagesLoaded < AUTO_LOAD_PAGES

  const ref = useInView<HTMLDivElement>(() => void fetchNextPage(), {
    enabled: autoLoad && hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
    rootMargin: '400px',
  })

  if (!hasNextPage) {
    return (
      <p className="mt-12 text-center text-sm text-muted-foreground">
        You&apos;ve reached the end of the ranking.
      </p>
    )
  }

  return (
    <div ref={ref} className="mt-12 flex min-h-12 justify-center">
      {isFetchingNextPage ? (
        <Loader2 className="size-6 animate-spin text-primary" aria-label="Loading more" />
      ) : (
        (!autoLoad || isFetchNextPageError) && (
          <Button
            variant="outline"
            size="lg"
            className="h-12 rounded-xl px-8"
            onClick={() => void fetchNextPage()}
          >
            {isFetchNextPageError ? "Couldn't load more. Try again" : 'Load more'}
          </Button>
        )
      )}
    </div>
  )
}
