import type { RecommendationsResponse } from '@/features/recommendations/types'
import { apiGet } from '@/lib/api-client'

/** GET /recommendations/anime?page=N (latest community recommendations). */
export function fetchRecommendations(
  page: number,
  signal?: AbortSignal,
): Promise<RecommendationsResponse> {
  return apiGet<RecommendationsResponse>('/recommendations/anime', { page }, signal)
}
