import { SearchX } from 'lucide-react'

import { GlassPanel } from '@/components/common/GlassPanel'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  title?: string
  message?: string
  className?: string
}

export function EmptyState({
  title = 'Nothing here yet',
  message = 'There is no content to show right now.',
  className,
}: EmptyStateProps) {
  return (
    <GlassPanel
      className={cn(
        'mx-auto flex max-w-md flex-col items-center gap-3 p-8 text-center',
        className,
      )}
    >
      <SearchX className="size-8 text-muted-foreground" aria-hidden="true" />
      <h3 className="font-heading text-xl font-semibold tracking-wide uppercase">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">{message}</p>
    </GlassPanel>
  )
}
