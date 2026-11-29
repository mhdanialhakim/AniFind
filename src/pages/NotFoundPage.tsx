import { Link } from 'react-router'

import { GlassPanel } from '@/components/common/GlassPanel'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <section className="flex min-h-svh items-center justify-center px-6 pt-24 pb-12">
      <GlassPanel className="flex max-w-md flex-col items-center gap-5 p-10 text-center">
        <p className="font-heading text-7xl font-bold text-primary">404</p>
        <h1 className="font-heading text-2xl font-semibold tracking-wide uppercase">
          Page not found
        </h1>
        <p className="text-muted-foreground">
          This page doesn&apos;t exist yet, or it wandered off to another isekai.
        </p>
        <Button asChild size="lg" className="h-11 rounded-full px-6">
          <Link to="/">Back to home</Link>
        </Button>
      </GlassPanel>
    </section>
  )
}
