import { Star } from 'lucide-react'

import { cn } from '@/lib/utils'

interface StarRatingProps {
  /** MyAnimeList score out of 10 (or null when unscored). */
  score: number | null
  className?: string
}

const STAR_COUNT = 5

/**
 * Shows a /10 score as 5 stars (score / 2), including partial stars.
 * Each star is an outline star with a filled star on top, clipped to a width.
 */
export function StarRating({ score, className }: StarRatingProps) {
  if (score === null || score <= 0) {
    return <p className={cn('text-sm text-muted-foreground', className)}>Not rated yet</p>
  }

  const outOfFive = score / 2

  return (
    <div
      className={cn('flex items-center gap-3', className)}
      role="img"
      aria-label={`Rated ${score.toFixed(2)} out of 10`}
    >
      <div className="flex gap-1" aria-hidden="true">
        {Array.from({ length: STAR_COUNT }, (_, index) => {
          // How much of this star to fill, between 0 and 1.
          const fill = Math.min(Math.max(outOfFive - index, 0), 1)
          return (
            <span key={index} className="relative size-5">
              <Star
                className="absolute inset-0 size-5 text-primary/40"
                strokeWidth={1.5}
              />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star className="size-5 fill-primary text-primary" strokeWidth={1.5} />
              </span>
            </span>
          )
        })}
      </div>
      <span className="text-sm font-medium text-foreground/90">{score.toFixed(2)}</span>
    </div>
  )
}
