import { Outlet, ScrollRestoration } from 'react-router'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'

/**
 * The shell shared by every page.
 * <Outlet /> is where React Router renders the current page (HomePage, NotFoundPage, ...).
 */
export function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* Scrolls to the top when you navigate to a new page */}
      <ScrollRestoration />
    </div>
  )
}
