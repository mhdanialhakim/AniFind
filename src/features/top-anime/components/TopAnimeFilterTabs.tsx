import { TOP_FILTERS, type TopAnimeFilter } from '@/features/top-anime/types'
import { cn } from '@/lib/utils'

interface TopAnimeFilterTabsProps {
  active: TopAnimeFilter | null
  onChange: (filter: TopAnimeFilter | null) => void
}

/** Ranking category pills: All · Airing · Upcoming · Popular · Favorites. */
export function TopAnimeFilterTabs({ active, onChange }: TopAnimeFilterTabsProps) {
  return (
    <div
      role="group"
      aria-label="Ranking"
      // On small screens the pills scroll sideways instead of wrapping
      className="-mx-6 flex [scrollbar-width:none] gap-2 overflow-x-auto px-6 pb-1"
    >
      {TOP_FILTERS.map((option) => {
        const isActive = option.value === active
        return (
          <button
            key={option.label}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/60',
              isActive
                ? 'border-primary/50 bg-primary/15 text-primary'
                : 'glass text-foreground/75 hover:border-white/20 hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
