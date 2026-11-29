import { HeroSection } from '@/features/hero/components/HeroSection'
import { RecommendationsSection } from '@/features/recommendations/components/RecommendationsSection'

/**
 * Pages stay thin: they only arrange feature sections.
 * Each feature fetches its own data, so they load (and fail) independently.
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <RecommendationsSection />
    </>
  )
}
