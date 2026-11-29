import type { ApiResponse } from '@/lib/types'

/**
 * One user recommendation from GET /recommendations/anime (Jikan Edge):
 * "if you liked `title`, try `recommendedTitle`".
 * Images are small thumbnails, and there are no URLs (we build MAL links ourselves).
 */
export interface AnimeRecommendation {
  malId: number
  title: string
  imageUrl: string | null
  recommendedMalId: number
  recommendedTitle: string
  recommendedImageUrl: string | null
  /** The user's text explaining why they're similar. */
  content: string
  username: string
}

/** GET /recommendations/anime response (100 items per page). */
export type RecommendationsResponse = ApiResponse<AnimeRecommendation[]>

/**
 * A stable id for a recommended pair, e.g. "5114-11061".
 * Used for de-duplication and as the React `key`.
 */
export function getRecommendationId(recommendation: AnimeRecommendation): string {
  return `${recommendation.malId}-${recommendation.recommendedMalId}`
}
