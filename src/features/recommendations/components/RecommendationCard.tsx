import { UserRound } from 'lucide-react'

import { Card, CardContent, CardFooter } from '@/components/ui/card'
import type { AnimeRecommendation } from '@/features/recommendations/types'
import { malAnimeUrl, malProfileUrl, toLargeImageUrl, truncateText } from '@/lib/utils'

interface RecommendationCardProps {
  recommendation: AnimeRecommendation
}

const EXCERPT_LENGTH = 180

/** A glass card showing a recommended anime pair, the user's reason, and who wrote it. */
export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  // Destructuring: pull the fields we need out of the object.
  const { content, username } = recommendation

  return (
    <Card className="h-full gap-0 rounded-2xl glass py-0 ring-0 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/40">
      <CardContent className="grid grid-cols-2 gap-3 p-4">
        <PosterLink
          label="If you liked"
          malId={recommendation.malId}
          title={recommendation.title}
          imageUrl={recommendation.imageUrl}
        />
        <PosterLink
          label="Try"
          malId={recommendation.recommendedMalId}
          title={recommendation.recommendedTitle}
          imageUrl={recommendation.recommendedImageUrl}
        />
      </CardContent>

      <CardContent className="flex-1 px-4 pb-4">
        <p className="text-sm leading-relaxed text-foreground/75">
          &ldquo;{truncateText(content, EXCERPT_LENGTH)}&rdquo;
        </p>
      </CardContent>

      <CardFooter className="border-t border-white/10 bg-transparent px-4 py-3">
        <a
          href={malProfileUrl(username)}
          target="_blank"
          rel="noreferrer"
          className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <UserRound className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            Recommended by{' '}
            <span className="font-medium text-foreground/90">{username}</span>
          </span>
        </a>
      </CardFooter>
    </Card>
  )
}

interface PosterLinkProps {
  label: string
  malId: number
  title: string
  imageUrl: string | null
}

/** One poster + title, linking to the anime's MyAnimeList page. */
function PosterLink({ label, malId, title, imageUrl }: PosterLinkProps) {
  return (
    <a
      href={malAnimeUrl(malId)}
      target="_blank"
      rel="noreferrer"
      className="group flex min-w-0 flex-col gap-2 rounded-xl focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
    >
      <span className="h-5 text-xs font-semibold tracking-widest text-primary/90 uppercase">
        {label}
      </span>
      <span className="block aspect-3/4 overflow-hidden rounded-xl bg-white/5">
        {/* The API gives tiny thumbnails; ask MAL's CDN for the large version instead */}
        <img
          src={toLargeImageUrl(imageUrl)}
          alt={`${title} poster`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="line-clamp-2 text-sm leading-snug font-semibold transition-colors group-hover:text-primary">
        {title}
      </span>
    </a>
  )
}
