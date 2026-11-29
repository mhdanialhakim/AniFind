import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { RouterProvider } from 'react-router'

import { queryClient } from '@/lib/query-client'
import { router } from '@/routes/router'

/**
 * App-wide providers.
 * A "provider" uses React context to make something available to every
 * component below it, without passing props through each level:
 * - QueryClientProvider: lets any component call useQuery()
 * - RouterProvider: renders the page that matches the URL
 */
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      {/* Floating panel to inspect queries and the cache. Only included in dev builds. */}
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
    </QueryClientProvider>
  )
}
