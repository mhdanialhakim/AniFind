import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { SearchDialog } from '@/features/search/components/SearchDialog'

/** True when the user is typing somewhere, so "/" should type a slash, not open search. */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT'
  )
}

/**
 * Navbar search icon. Owns the dialog's open state and the keyboard
 * shortcuts: Ctrl+K / ⌘K anywhere, or "/" when not typing.
 */
export function SearchButton() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isCmdK = event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)
      const isSlash = event.key === '/' && !isTypingTarget(event.target)
      if (isCmdK || isSlash) {
        event.preventDefault() // stop the browser's own Ctrl+K / quick-find
        setOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    // Cleanup: remove the listener when the component unmounts.
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <Button
        variant="ghost"
        size="icon-lg"
        className="rounded-full text-foreground/80 hover:bg-white/10"
        aria-label="Search anime (Ctrl+K)"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <Search className="size-5" />
      </Button>
      <SearchDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
