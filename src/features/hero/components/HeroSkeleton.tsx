import { Skeleton } from '@/components/ui/skeleton'

/** Placeholder with the same shape as the hero, shown while data loads. */
export function HeroSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading this season's anime"
      className="relative flex min-h-svh flex-col bg-[radial-gradient(ellipse_at_top_left,oklch(0.84_0.13_190/0.10),transparent_60%)]"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-10 px-6 pt-32 pb-10 sm:pb-14 lg:grid-cols-2 lg:gap-12 lg:pt-28">
        <div className="flex max-w-xl flex-col gap-5 lg:self-center">
          <Skeleton className="h-7 w-32 rounded-full bg-white/10" />
          <Skeleton className="h-14 w-full bg-white/10 sm:h-16" />
          <Skeleton className="h-14 w-2/3 bg-white/10 sm:h-16" />
          <div className="space-y-2.5 pt-2">
            <Skeleton className="h-4 w-full bg-white/10" />
            <Skeleton className="h-4 w-full bg-white/10" />
            <Skeleton className="h-4 w-11/12 bg-white/10" />
            <Skeleton className="h-4 w-3/4 bg-white/10" />
          </div>
          <Skeleton className="h-5 w-40 bg-white/10" />
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-12 w-40 rounded-xl bg-white/10" />
            <Skeleton className="h-12 w-32 rounded-xl bg-white/10" />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-8 lg:justify-between">
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <Skeleton className="aspect-3/4 w-52 rounded-3xl bg-white/10 xl:w-60 2xl:w-72" />
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex gap-3 overflow-hidden py-1">
              {Array.from({ length: 4 }, (_, i) => (
                <Skeleton
                  key={i}
                  className="aspect-3/4 w-32 shrink-0 rounded-2xl bg-white/10 sm:w-36 lg:w-auto lg:flex-1"
                />
              ))}
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <Skeleton className="size-12 rounded-full bg-white/10 sm:size-14" />
              <Skeleton className="size-12 rounded-full bg-white/10 sm:size-14" />
              <Skeleton className="h-0.5 flex-1 bg-white/10" />
              <Skeleton className="h-8 w-16 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </section>
  )
}
