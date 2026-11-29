/**
 * Anime types for Jikan Edge (only the fields we use; the API returns more,
 * which TypeScript simply ignores). Docs: https://jikan.lucashdo.com/docs
 */

/**
 * A short anime item, as returned by list endpoints like GET /seasons/now
 * and GET /top/anime (no synopsis, trailer or rank).
 */
export interface AnimeListItem {
  malId: number
  title: string
  imageUrl: string | null
  score: number | null
  type: string | null
  episodes: number | null
  startDate: string | null
  /** How many MyAnimeList users added it: a good popularity measure. */
  members: number | null
  /** Seasonal lists only: true for shows carried over from an earlier season. */
  continuing?: boolean
}

/** Poster in three sizes. */
export interface AnimeImages {
  small: string | null
  medium: string | null
  large: string | null
}

/** YouTube trailer info. All fields are null when there's no trailer. */
export interface AnimeTrailer {
  youtubeId: string | null
  url: string | null
  embedUrl: string | null
}

/** A genre/theme reference. */
export interface MalResource {
  malId: number
  name: string
  url: string
}

/** The full anime from GET /anime/{id}. */
export interface Anime {
  malId: number
  url: string
  /** Default (romaji) title. Always present. */
  title: string
  titleEnglish: string | null
  images: AnimeImages
  trailer: AnimeTrailer
  synopsis: string | null
  type: string | null
  episodes: number | null
  status: string | null
  score: number | null
  rank: number | null
  year: number | null
  season: string | null
  genres: MalResource[]
}
