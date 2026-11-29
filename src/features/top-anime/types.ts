import type { AnimeListItem } from '@/features/hero/types'

/** The ranking categories `GET /top/anime?filter=` accepts (no filter = top rated). */
export type TopAnimeFilter = 'airing' | 'upcoming' | 'bypopularity' | 'favorite'

interface TopFilterOption {
  /** `null` = no filter: the overall top-rated ranking. */
  value: TopAnimeFilter | null
  label: string
  /** One line shown under the page title. */
  description: string
}

/** The tabs above the grid, in display order. */
export const TOP_FILTERS: readonly TopFilterOption[] = [
  {
    value: null,
    label: 'All',
    description: 'The highest-rated anime of all time on MyAnimeList.',
  },
  {
    value: 'airing',
    label: 'Airing',
    description: 'The best-rated shows airing right now.',
  },
  {
    value: 'upcoming',
    label: 'Upcoming',
    description: 'The most anticipated anime that haven’t aired yet.',
  },
  {
    value: 'bypopularity',
    label: 'Popular',
    description: 'The anime the most MyAnimeList members have added.',
  },
  {
    value: 'favorite',
    label: 'Favorites',
    description: 'The anime most often marked as a favorite.',
  },
]

/**
 * Turns a `?filter=` value from the URL into a valid filter, or null.
 * The URL can contain anything (a typo, an old link), and the API returns a
 * 400 for unknown filters, so we only accept values from TOP_FILTERS.
 */
export function parseTopFilter(value: string | null): TopAnimeFilter | null {
  return (
    TOP_FILTERS.find((option) => option.value !== null && option.value === value)
      ?.value ?? null
  )
}

/** A list item plus its position in the ranking (the API doesn't send one). */
export type RankedAnime = AnimeListItem & { rank: number }
