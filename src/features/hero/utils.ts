import type { Anime, AnimeTrailer } from '@/features/hero/types'

/** English title when available (what most users search for), otherwise the default one. */
export function getDisplayTitle(anime: Pick<Anime, 'title' | 'titleEnglish'>): string {
  return anime.titleEnglish ?? anime.title
}

/** Best poster for the hero: large, falling back to medium. */
export function getHeroPoster(anime: Pick<Anime, 'images'>): string | undefined {
  return anime.images.large ?? anime.images.medium ?? undefined
}

/**
 * Badge text for a featured slide: its popularity position this season,
 * e.g. "#1 Popular This Season". (We don't print the season name: the API
 * leaves `season` empty for some shows, which made badges inconsistent.)
 */
export function getSeasonBadge(position: number): string {
  return `#${position} Popular This Season`
}

/**
 * Turn the trailer info into a YouTube embed URL, or null when there's no trailer.
 * The API sometimes fills only `embedUrl` or only `youtubeId`, so we try both.
 */
export function getTrailerEmbedUrl(trailer: AnimeTrailer): string | null {
  let embed: URL | null = null

  if (trailer.embedUrl) {
    try {
      embed = new URL(trailer.embedUrl)
    } catch {
      embed = null
    }
  }
  if (!embed && trailer.youtubeId) {
    embed = new URL(`https://www.youtube-nocookie.com/embed/${trailer.youtubeId}`)
  }
  if (!embed) return null

  // Start playing as soon as the dialog opens (the user just clicked "Trailer").
  embed.searchParams.set('autoplay', '1')
  return embed.toString()
}
