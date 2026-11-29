import type { Anime } from '@/features/hero/types'
import { apiGet } from '@/lib/api-client'
import type { ApiResponse } from '@/lib/types'

/** GET /anime/{id}: everything about one anime. */
export async function fetchAnimeById(
  malId: number,
  signal?: AbortSignal,
): Promise<Anime> {
  const response = await apiGet<ApiResponse<Anime>>(`/anime/${malId}`, {}, signal)
  return response.data
}
