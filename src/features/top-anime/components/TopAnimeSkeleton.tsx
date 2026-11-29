import { Skeleton } from '@/components/ui/skeleton'

/** Card-shaped placeholders matching <TopAnimeCard>. */
export function TopAnimeSkeleton({ count = 10 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="flex flex-col gap-3" aria-hidden="true">
          <div className="overflow-hidden rounded-2xl glass">
            <Skeleton className="aspect-3/4 w-full rounded-none bg-white/10" />
            <div className="flex justify-between px-3 py-2.5">
              <Skeleton className="h-3.5 w-12 bg-white/10" />
              <Skeleton className="h-3.5 w-16 bg-white/10" />
            </div>
          </div>
          <Skeleton className="h-4 w-4/5 bg-white/10" />
        </li>
      ))}
    </>
  )
}
