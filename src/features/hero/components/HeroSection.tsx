import type { ReactNode } from 'react'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { HeroSkeleton } from '@/features/hero/components/HeroSkeleton'
import { HeroSlider } from '@/features/hero/components/HeroSlider'
import { useFeaturedAnime } from '@/features/hero/hooks/useFeaturedAnime'

const SLIDE_COUNT = 5

/**
 * Decides WHAT to show based on the query state:
 * loading -> skeleton, error -> retry, empty -> message, success -> slider.
 * The slider itself only ever receives real data, which keeps it simple.
 */
export function HeroSection() {
  const { data, isPending, isError, error, refetch, isFetching } =
    useFeaturedAnime(SLIDE_COUNT)

  if (isPending) return <HeroSkeleton />

  if (isError) {
    return (
      <HeroShell>
        <ErrorState
          title="Couldn't load this season's anime"
          // The API's own explanation when it sent one (see lib/api-client.ts)
          message={error.message}
          onRetry={() => void refetch()}
          isRetrying={isFetching}
        />
      </HeroShell>
    )
  }

  if (data.length === 0) {
    return (
      <HeroShell>
        <EmptyState
          title="No seasonal anime found"
          message="This season's anime list is empty right now."
        />
      </HeroShell>
    )
  }

  return <HeroSlider animeList={data} />
}

/** Full-height wrapper used for the error and empty states. */
function HeroShell({ children }: { children: ReactNode }) {
  return (
    <section className="flex min-h-svh items-center justify-center bg-[radial-gradient(ellipse_at_top,oklch(0.84_0.13_190/0.12),transparent_60%)] px-6 pt-28 pb-16">
      {children}
    </section>
  )
}
