import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

/**
 * Props: everything a normal <div> accepts (`ComponentProps<'div'>`),
 * plus our own `strong` flag. `...props` passes the rest straight through,
 * so <GlassPanel id="x" onClick={...}> just works.
 */
interface GlassPanelProps extends ComponentProps<'div'> {
  /** Use the more opaque glass, for panels over busy images. */
  strong?: boolean
}

/** Reusable frosted-glass container (styles live in index.css). */
export function GlassPanel({ strong = false, className, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(strong ? 'glass-strong' : 'glass', 'rounded-2xl', className)}
      {...props}
    />
  )
}
