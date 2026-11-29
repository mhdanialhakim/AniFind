import { Link } from 'react-router'

import { cn } from '@/lib/utils'

/** The AniFind wordmark. Links back to the home page. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn(
        'font-logo text-2xl font-bold tracking-tight transition-opacity hover:opacity-80',
        className,
      )}
    >
      Ani<span className="text-primary">Find</span>
    </Link>
  )
}
