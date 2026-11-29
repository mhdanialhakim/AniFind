import type { Anime } from '@/features/hero/types'
import { getDisplayTitle, getHeroPoster } from '@/features/hero/utils'
import { cn } from '@/lib/utils'

interface HeroPosterProps {
  anime: Anime
  className?: string
}

/**
 * The featured anime's poster, shown sharp in a glass frame.
 * Posters are only ~425px wide, so we cap the card at 18rem (288px)
 * so it never looks blurry or pixelated.
 */
export function HeroPoster({ anime, className }: HeroPosterProps) {
  const src = getHeroPoster(anime)

  return (
    <figure
      className={cn(
        'relative w-52 shrink-0 rounded-3xl glass p-2 xl:w-60 2xl:w-72',
        // Same entrance as the text, so poster and title change together
        'motion-safe:animate-in motion-safe:duration-700 motion-safe:zoom-in-95 motion-safe:fade-in',
        className,
      )}
    >
      {/* Soft glow: a blurred copy of the same image (already cached, so no
          extra download) spreads the poster's colors into the empty space.
          aria-hidden + empty alt keep screen readers from announcing it twice.
          max-w-none: Tailwind's base styles cap every img at 100% width. */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 size-[calc(100%+4rem)] max-w-none rounded-[3rem] object-cover opacity-60 blur-3xl"
      />
      <img
        src={src}
        alt={`${getDisplayTitle(anime)} poster`}
        className="aspect-3/4 w-full rounded-2xl object-cover"
      />
    </figure>
  )
}
