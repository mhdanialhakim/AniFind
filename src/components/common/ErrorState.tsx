import { AlertTriangle, RotateCw } from 'lucide-react'

import { GlassPanel } from '@/components/common/GlassPanel'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ErrorStateProps {
  title?: string
  message?: string
  /** Called when the user clicks "Try again". Hidden when not provided. */
  onRetry?: () => void
  /** True while a retry is in flight, so the button shows progress. */
  isRetrying?: boolean
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this content.',
  onRetry,
  isRetrying = false,
  className,
}: ErrorStateProps) {
  return (
    <GlassPanel
      role="alert"
      className={cn(
        'mx-auto flex max-w-md flex-col items-center gap-4 p-8 text-center',
        className,
      )}
    >
      <AlertTriangle className="size-8 text-destructive" aria-hidden="true" />
      <div className="space-y-1">
        <h3 className="font-heading text-xl font-semibold tracking-wide uppercase">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="lg" onClick={onRetry} disabled={isRetrying}>
          <RotateCw className={cn(isRetrying && 'animate-spin')} aria-hidden="true" />
          {isRetrying ? 'Retrying…' : 'Try again'}
        </Button>
      )}
    </GlassPanel>
  )
}
