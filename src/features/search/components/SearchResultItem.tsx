import { ExternalLink, Star } from 'lucide-react'

import type { AnimeSearchResult } from '@/features/search/types'

interface SearchResultItemProps {
  anime: AnimeSearchResult
}

/** One search result: small poster, title, facts and a short synopsis. Opens MAL. */
export function SearchResultItem({ anime }: SearchResultItemProps) {
  // "TV · 2002 · 220 eps", skipping anything missing
  const facts = [
    anime.type,
    anime.startDate?.slice(0, 4),
    anime.episodes ? `${anime.episodes} eps` : null,
  ].filter(Boolean)

  return (
    <li>
      <a
        href={anime.url}
        target="_blank"
        rel="noreferrer"
        className="group flex gap-4 rounded-xl p-2.5 transition-colors outline-none hover:bg-white/5 focus-visible:bg-white/5 focus-visible:ring-2 focus-visible:ring-primary/60"
      >
        <div className="aspect-3/4 w-14 shrink-0 overflow-hidden rounded-lg bg-white/5 sm:w-16">
          {anime.imageUrl && (
            // loading="lazy": the browser only downloads posters scrolled into view
            <img
              src={anime.imageUrl}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1 py-0.5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 font-semibold text-foreground group-hover:text-primary">
              {anime.title}
            </h3>
            <ExternalLink
              className="mt-0.5 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden="true"
            />
          </div>

          <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
            {facts.length > 0 && <span>{facts.join(' · ')}</span>}
            {anime.score !== null && anime.score > 0 && (
              <span className="inline-flex items-center gap-1 text-foreground/80">
                <Star className="size-3 fill-primary text-primary" aria-hidden="true" />
                {anime.score.toFixed(2)}
              </span>
            )}
          </p>

          {anime.synopsis && (
            <p className="line-clamp-2 text-sm text-foreground/70">{anime.synopsis}</p>
          )}
        </div>
      </a>
    </li>
  )
}
