import { NavLink } from 'react-router'

import { GlassPanel } from '@/components/common/GlassPanel'
import { Logo } from '@/components/common/Logo'
import { MobileNav } from '@/components/layout/MobileNav'
import { NAV_LINKS } from '@/components/layout/navLinks'
import { SearchButton } from '@/features/search/components/SearchButton'
import { cn } from '@/lib/utils'

/**
 * Floating glass navbar: links on the left, logo in the centre,
 * search on the right. Below `md` the links move into <MobileNav>.
 */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <GlassPanel className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-5">
        {/* Left: hamburger on mobile, links on desktop */}
        <div className="flex items-center">
          <MobileNav />
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  {/* NavLink gives us `isActive` so the current page can be highlighted */}
                  <NavLink
                    to={link.to}
                    end
                    className={({ isActive }) =>
                      cn(
                        'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'text-primary'
                          : 'text-foreground/75 hover:bg-white/5 hover:text-foreground',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Logo />

        {/* Right: search button, which opens the search dialog (also Ctrl+K or "/") */}
        <div className="flex items-center justify-end">
          <SearchButton />
        </div>
      </GlassPanel>
    </header>
  )
}
