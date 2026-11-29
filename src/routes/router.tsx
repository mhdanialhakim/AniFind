import { createBrowserRouter } from 'react-router'

import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { TopAnimePage } from '@/pages/TopAnimePage'

/**
 * All routes in one place.
 * Children of the Layout route render inside its <Outlet />, so every page
 * gets the navbar and footer for free.
 *
 * To add a page: create it in src/pages/, then add `{ path: 'top', element: <TopPage /> }`
 * to `children` below (and a link in components/layout/navLinks.ts).
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'top', element: <TopAnimePage /> },
      // Catch-all: any URL that matches nothing above.
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
