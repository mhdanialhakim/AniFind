import { ExternalLink, Play } from 'lucide-react'

import { StarRating } from '@/components/common/StarRating'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Anime } from '@/features/hero/types'
import { getDisplayTitle, getSeasonBadge } from '@/features/hero/utils'
import { cn } from '@/lib/utils'

interface HeroContentProps {
  anime: Anime
  /** 1-based popularity position this season, shown in the badge. */
  position: number
  hasTrailer: boolean
  /** Callback prop: the parent decides what "play trailer" does (opens its dialog). */
  onPlayTrailer: () => void
  className?: string
}

/** Removes MAL's "[Written by MAL Rewrite]" credit line from synopses. */
function cleanSynopsis(synopsis: string | null): string {
  if (!synopsis) return 'No synopsis available yet.'
  return synopsis.replace(/\[Written by MAL Rewrite\]/gi, '').trim()
}

/** Left side of the hero: badge, title, synopsis, rating and buttons. */
export function HeroContent({
  anime,
  position,
  hasTrailer,
  onPlayTrailer,
  className,
}: HeroContentProps) {
  const title = getDisplayTitle(anime)
  // Small facts line, skipping anything that's missing: "TV · 64 eps · 2009"
  const facts = [
    anime.type,
    anime.episodes ? `${anime.episodes} eps` : null,
    anime.year,
  ].filter(Boolean)

  return (
    <div
      className={cn(
        'flex max-w-xl flex-col items-start gap-5 motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-4',
        className,
      )}
    >
      <Badge className="h-7 rounded-full border-primary/30 bg-primary/10 px-3 text-sm font-semibold text-primary">
        {getSeasonBadge(position)}
      </Badge>

      <h1 className="line-clamp-3 font-heading text-5xl leading-[0.95] font-bold tracking-wide text-balance uppercase sm:text-6xl xl:text-7xl">
        {title}
      </h1>

      {facts.length > 0 && (
        <p className="text-sm font-medium tracking-wide text-foreground/70">
          {facts.join('  ·  ')}
        </p>
      )}

      <p className="line-clamp-4 text-base leading-relaxed text-foreground/80">
        {cleanSynopsis(anime.synopsis)}
      </p>

      <StarRating score={anime.score} />

      <div className="flex flex-wrap gap-3 pt-2">
        {/* asChild: the Button styles are applied to the <a> instead of a <button> */}
        <Button
          asChild
          size="lg"
          className="h-12 rounded-xl px-6 text-base font-semibold"
        >
          <a href={anime.url} target="_blank" rel="noreferrer">
            View on MAL
            <ExternalLink aria-hidden="true" />
          </a>
        </Button>

        {hasTrailer && (
          <Button
            variant="outline"
            size="lg"
            onClick={onPlayTrailer}
            className="h-12 rounded-xl border-primary/60 bg-transparent px-6 text-base font-semibold hover:bg-primary/10 dark:border-primary/60 dark:bg-transparent dark:hover:bg-primary/10"
          >
            <Play aria-hidden="true" />
            Trailer
          </Button>
        )}
      </div>
    </div>
  )
}
