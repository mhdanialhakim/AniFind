import type { Anime } from '@/features/hero/types'
import { getHeroPoster } from '@/features/hero/utils'
import { cn } from '@/lib/utils'

interface HeroBackgroundProps {
  animeList: Anime[]
  activeIndex: number
}

/**
 * Blurred poster backdrop.
 * Jikan posters are small portraits, so instead of stretching them sharp
 * we scale them up, blur them heavily and darken them: a soft colour wash.
 * All posters are stacked and cross-faded, so changing slides is smooth.
 */
export function HeroBackground({ animeList, activeIndex }: HeroBackgroundProps) {
  return (
    <div className="absolute inset-0 -z-10 overflow-clip" aria-hidden="true">
      {animeList.map((anime, index) => (
        <img
          key={anime.malId}
          src={getHeroPoster(anime)}
          alt=""
          className={cn(
            'absolute inset-0 size-full scale-125 object-cover blur-3xl saturate-150 transition-opacity duration-1000 ease-out',
            index === activeIndex ? 'opacity-100' : 'opacity-0',
          )}
        />
      ))}

      {/* Dark gradients keep text readable: strongest on the left (text side) and bottom. */}
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/60 to-background/10" />
      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/40" />
    </div>
  )
}
