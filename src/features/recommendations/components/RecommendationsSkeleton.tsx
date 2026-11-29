import { Skeleton } from '@/components/ui/skeleton'

/** Card-shaped placeholders matching <RecommendationCard>. */
export function RecommendationsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="flex flex-col gap-4 rounded-2xl glass p-4"
          aria-hidden="true"
        >
          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map((j) => (
              <div key={j} className="flex flex-col gap-2">
                <Skeleton className="h-3 w-16 bg-white/10" />
                <Skeleton className="aspect-3/4 w-full rounded-xl bg-white/10" />
                <Skeleton className="h-4 w-4/5 bg-white/10" />
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3.5 w-full bg-white/10" />
            <Skeleton className="h-3.5 w-full bg-white/10" />
            <Skeleton className="h-3.5 w-2/3 bg-white/10" />
          </div>
          <Skeleton className="h-4 w-40 bg-white/10" />
        </div>
      ))}
    </>
  )
}
