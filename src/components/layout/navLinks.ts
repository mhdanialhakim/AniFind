/**
 * Main navigation, defined once and used by the desktop Navbar and the
 * mobile menu. Add a page? Add its link here (see README: "How to add a new page").
 * Pages that don't exist yet fall through to the 404 page.
 */
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Top Anime', to: '/top' },
] as const
