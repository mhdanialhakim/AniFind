import { Star } from 'lucide-react'

import type { RankedAnime } from '@/features/top-anime/types'
import { cn, malAnimeUrl } from '@/lib/utils'

interface TopAnimeCardProps {
  anime: RankedAnime
}

/**
 * Poster card: rank chip on the poster, a small info strip under it,
 * and the title below the card. The whole thing links to MyAnimeList.
 */
export function TopAnimeCard({ anime }: TopAnimeCardProps) {
  const isPodium = anime.rank <= 3
  // "TV · 28 eps", skipping missing parts
  const facts = [anime.type, anime.episodes ? `${anime.episodes} eps` : null]
    .filter(Boolean)
    .join(' · ')

  return (
    <li>
      <a
        href={malAnimeUrl(anime.malId)}
        target="_blank"
        rel="noreferrer"
        className="group flex flex-col gap-3 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
      >
        <div className="overflow-hidden rounded-2xl glass transition-[border-color,transform] duration-300 group-hover:border-primary/40 motion-safe:group-hover:-translate-y-1">
          <div className="relative aspect-3/4 overflow-hidden bg-white/5">
            {anime.imageUrl && (
              // loading="lazy": posters further down the page download only when needed
              <img
                src={anime.imageUrl}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            )}
            <span
              className={cn(
                'absolute top-2 left-2 rounded-lg px-2 py-0.5 text-sm font-bold tabular-nums',
                isPodium
                  ? 'bg-primary text-primary-foreground'
                  : 'glass-strong text-foreground',
              )}
            >
              #{anime.rank}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs">
            {anime.score ? (
              <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                {anime.score.toFixed(2)}
              </span>
            ) : (
              <span className="text-muted-foreground">No score yet</span>
            )}
            {facts && <span className="truncate text-muted-foreground">{facts}</span>}
          </div>
        </div>

        <h3 className="line-clamp-2 px-0.5 text-sm leading-snug font-medium text-foreground/90 transition-colors group-hover:text-primary sm:text-base">
          {anime.title}
        </h3>
      </a>
    </li>
  )
}
