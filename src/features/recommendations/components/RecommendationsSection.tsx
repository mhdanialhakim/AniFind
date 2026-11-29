import { Loader2 } from 'lucide-react'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button } from '@/components/ui/button'
import { RecommendationCard } from '@/features/recommendations/components/RecommendationCard'
import { RecommendationsSkeleton } from '@/features/recommendations/components/RecommendationsSkeleton'
import { useRecommendations } from '@/features/recommendations/hooks/useRecommendations'
import { getRecommendationId } from '@/features/recommendations/types'

const GRID_CLASSES = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'

export function RecommendationsSection() {
  const {
    items,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    canLoadMore,
    loadMore,
  } = useRecommendations()

  /**
   * Pick what to render for the current query state.
   * Each branch returns early, so the JSX below stays readable.
   */
  function renderBody() {
    // First load: nothing cached yet.
    if (isPending) {
      return (
        <div className={GRID_CLASSES}>
          <RecommendationsSkeleton />
        </div>
      )
    }

    // The first page failed (a failed "load more" keeps the items we already have).
    if (isError && items.length === 0) {
      return (
        <ErrorState
          title="Couldn't load recommendations"
          message={error.message}
          onRetry={() => void refetch()}
          isRetrying={isFetching}
        />
      )
    }

    if (items.length === 0) {
      return (
        <EmptyState
          title="No recommendations yet"
          message="Check back later for fresh picks from the community."
        />
      )
    }

    return (
      <>
        <ul className={GRID_CLASSES}>
          {items.map((recommendation) => (
            // `key` lets React track each card between renders. Use a stable id, not the index.
            <li key={getRecommendationId(recommendation)}>
              <RecommendationCard recommendation={recommendation} />
            </li>
          ))}
        </ul>
        {isFetchingNextPage && (
          <div className={`${GRID_CLASSES} mt-6`}>
            <RecommendationsSkeleton count={3} />
          </div>
        )}

        <div className="mt-12 flex flex-col items-center gap-3">
          {isFetchNextPageError && (
            <p role="alert" className="text-sm text-destructive">
              Couldn&apos;t load more. Please try again.
            </p>
          )}
          {canLoadMore ? (
            <Button
              variant="outline"
              size="lg"
              onClick={loadMore}
              disabled={isFetchingNextPage}
              className="h-12 rounded-full border-white/20 glass px-8 text-base hover:border-primary hover:text-primary dark:bg-transparent dark:hover:bg-primary/10"
            >
              {isFetchingNextPage && (
                <Loader2 className="animate-spin" aria-hidden="true" />
              )}
              {isFetchingNextPage ? 'Loading…' : 'Load more'}
            </Button>
          ) : (
            <p className="text-sm text-muted-foreground">You&apos;ve reached the end.</p>
          )}
        </div>
      </>
    )
  }

  return (
    <section
      aria-labelledby="recommendations-heading"
      className="mx-auto max-w-7xl px-6 py-20 sm:py-28"
    >
      <div className="mb-12">
        <SectionHeading
          id="recommendations-heading"
          eyebrow="From the community"
          title="If you liked this, try that"
          description="Anime pairs that fans recommend together, with their reasons why."
        />
      </div>
      {renderBody()}
    </section>
  )
}
