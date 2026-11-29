import { useSearchParams } from 'react-router'

import { SectionHeading } from '@/components/common/SectionHeading'
import { TopAnimeFilterTabs } from '@/features/top-anime/components/TopAnimeFilterTabs'
import { TopAnimeGrid } from '@/features/top-anime/components/TopAnimeGrid'
import {
  parseTopFilter,
  TOP_FILTERS,
  type TopAnimeFilter,
} from '@/features/top-anime/types'

/**
 * /top: MyAnimeList rankings. The chosen tab lives in the URL (`?filter=airing`),
 * not in useState, so it survives a reload, can be shared as a link, and the
 * browser's Back button returns to the previous tab.
 */
export function TopAnimePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filter = parseTopFilter(searchParams.get('filter'))
  const activeOption = TOP_FILTERS.find((option) => option.value === filter)

  function changeFilter(next: TopAnimeFilter | null) {
    // preventScrollReset: keep the scroll position when only the tab changes
    setSearchParams(next ? { filter: next } : {}, { preventScrollReset: true })
  }

  return (
    <section
      aria-labelledby="top-anime-title"
      className="mx-auto max-w-7xl px-6 pt-32 pb-20 lg:pt-36"
    >
      <div className="flex flex-col gap-8">
        <SectionHeading
          id="top-anime-title"
          eyebrow="Rankings"
          title="Top Anime"
          description={activeOption?.description}
        />
        <TopAnimeFilterTabs active={filter} onChange={changeFilter} />
        {/* key: a fresh grid per tab, so its scroll trigger and state start clean */}
        <TopAnimeGrid key={filter ?? 'all'} filter={filter} />
      </div>
    </section>
  )
}
