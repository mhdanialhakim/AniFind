// `cn()` merges class names and resolves Tailwind conflicts:
// cn('px-2', isActive && 'px-4') -> 'px-4'. Used by every shadcn component.
export { cn } from 'cn'

const MAL_URL = 'https://myanimelist.net'

/**
 * MyAnimeList's image CDN serves each poster in several sizes, picked by a
 * letter before the extension:
 *   .../138006t.jpg  thumbnail (tiny)
 *   .../138006.jpg   medium
 *   .../138006l.jpg  large
 * Some API responses only give thumbnails, so this rewrites any size to large.
 * Non-MAL URLs are returned unchanged.
 */
export function toLargeImageUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined
  if (!url.includes('cdn.myanimelist.net')) return url
  return url.replace(/(\/\d+)[tl]?\.(jpg|jpeg|webp)(\?.*)?$/, '$1l.$2')
}

/** Link to an anime's page on MyAnimeList. */
export function malAnimeUrl(malId: number): string {
  return `${MAL_URL}/anime/${malId}`
}

/** Link to a user's MyAnimeList profile. */
export function malProfileUrl(username: string): string {
  return `${MAL_URL}/profile/${encodeURIComponent(username)}`
}

/** 1 -> "01", 12 -> "12". Used for the slide counter. */
export function padNumber(value: number, length = 2): string {
  return String(value).padStart(length, '0')
}

/** Shorten text to roughly `maxLength` characters without cutting a word in half. */
export function truncateText(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLength) return clean
  const cut = clean.slice(0, maxLength)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:!?-]+$/, '')}…`
}
