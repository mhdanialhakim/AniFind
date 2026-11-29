import { Loader2, Search, X } from 'lucide-react'
import { useRef, useState } from 'react'

import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { SearchResultItem } from '@/features/search/components/SearchResultItem'
import { MIN_QUERY_LENGTH, useAnimeSearch } from '@/features/search/hooks/useAnimeSearch'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useInView } from '@/hooks/useInView'

/** Wait this long after the last key press before searching. */
const DEBOUNCE_MS = 400

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Search-by-title dialog. The parent (SearchButton) owns `open`. */
export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        // No X button: Escape or clicking outside closes the dialog.
        showCloseButton={false}
        className="top-4 flex max-h-[calc(100svh-2rem)] translate-y-0 flex-col gap-0 overflow-hidden rounded-2xl glass-strong p-0 sm:top-[10vh] sm:max-h-[80vh] sm:max-w-2xl"
      >
        <DialogTitle className="sr-only">Search anime</DialogTitle>
        <DialogDescription className="sr-only">
          Type an anime title. Results open on MyAnimeList in a new tab.
        </DialogDescription>
        {/* The dialog unmounts its content when closed, so SearchPanel's state
            (the typed text) resets on its own every time the dialog reopens. */}
        <SearchPanel />
      </DialogContent>
    </Dialog>
  )
}

function SearchPanel() {
  const [text, setText] = useState('')
  const query = useDebouncedValue(text, DEBOUNCE_MS)
  const search = useAnimeSearch(query)
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <>
      <div className="relative border-b border-white/10 p-3">
        <Search
          className="pointer-events-none absolute top-1/2 left-6 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          ref={inputRef}
          // type="text", not "search": Chrome uses Escape to clear a search input,
          // which would swallow the first Escape meant to close the dialog.
          type="text"
          enterKeyHint="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Search anime by title…"
          aria-label="Anime title"
          maxLength={64} // the API rejects queries longer than 64 characters
          autoComplete="off"
          className="h-12 rounded-xl border-white/10 bg-white/5 pr-20 pl-10 text-base md:text-base dark:bg-white/5"
        />
        <div className="absolute top-1/2 right-6 flex -translate-y-1/2 items-center gap-1">
          {search.isFetching && !search.isFetchingNextPage && (
            <Loader2
              className="size-4 animate-spin text-primary"
              aria-label="Searching"
            />
          )}
          {text && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="rounded-full"
              aria-label="Clear search"
              onClick={() => {
                setText('')
                inputRef.current?.focus()
              }}
            >
              <X />
            </Button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
        <SearchResults search={search} query={query.trim()} />
      </div>
    </>
  )
}

interface SearchResultsProps {
  search: ReturnType<typeof useAnimeSearch>
  query: string
}

/** Picks what to show: hint, loading, error, empty, or the result list. */
function SearchResults({ search, query }: SearchResultsProps) {
  if (!search.isQueryLongEnough) {
    return (
      <p className="px-4 py-10 text-center text-sm text-muted-foreground">
        {query.length === 0
          ? 'Start typing to search thousands of anime.'
          : `Type at least ${MIN_QUERY_LENGTH} characters.`}
      </p>
    )
  }

  if (search.isPending) return <SearchResultsSkeleton />

  if (search.isError && search.items.length === 0) {
    return (
      <ErrorState
        className="my-6 border-0 bg-transparent shadow-none"
        title="Search failed"
        message={search.error.message}
        onRetry={() => void search.refetch()}
        isRetrying={search.isRefetching}
      />
    )
  }

  if (search.items.length === 0) {
    return (
      <EmptyState
        className="my-6 border-0 bg-transparent shadow-none"
        title="No anime found"
        message={`Nothing matches "${query}". Try another spelling or the Japanese title.`}
      />
    )
  }

  return (
    <>
      {/* Screen readers hear how many results there are */}
      <p className="sr-only" aria-live="polite">
        {search.items.length}
        {search.hasNextPage ? ' or more' : ''} results
      </p>
      {/* Dim old results while a new search is loading (placeholder data) */}
      <ul
        className={
          search.isPlaceholderData
            ? 'opacity-60 transition-opacity'
            : 'transition-opacity'
        }
      >
        {search.items.map((anime) => (
          <SearchResultItem key={anime.malId} anime={anime} />
        ))}
      </ul>
      <LoadMoreSentinel search={search} />
    </>
  )
}

/**
 * Lazy loading: an invisible element at the end of the list. When it scrolls
 * into view, IntersectionObserver tells us, and we fetch the next page.
 * The button is a fallback (and the retry path if loading more failed).
 */
function LoadMoreSentinel({ search }: { search: SearchResultsProps['search'] }) {
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = search
  const ref = useInView<HTMLDivElement>(() => void fetchNextPage(), {
    enabled: hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
  })

  if (!hasNextPage) {
    return (
      <p className="py-4 text-center text-xs text-muted-foreground">End of results</p>
    )
  }

  return (
    <div ref={ref} className="flex justify-center py-4">
      {isFetchingNextPage ? (
        <Loader2 className="size-5 animate-spin text-primary" aria-label="Loading more" />
      ) : (
        <Button variant="outline" onClick={() => void fetchNextPage()}>
          {isFetchNextPageError ? "Couldn't load more. Try again" : 'Load more'}
        </Button>
      )}
    </div>
  )
}

function SearchResultsSkeleton() {
  return (
    <ul aria-label="Loading results" aria-busy="true">
      {Array.from({ length: 5 }, (_, i) => (
        <li key={i} className="flex gap-4 p-2.5">
          <Skeleton className="aspect-3/4 w-14 shrink-0 rounded-lg bg-white/10 sm:w-16" />
          <div className="flex flex-1 flex-col gap-2 py-1">
            <Skeleton className="h-4 w-2/3 bg-white/10" />
            <Skeleton className="h-3 w-1/3 bg-white/10" />
            <Skeleton className="h-3 w-full bg-white/10" />
          </div>
        </li>
      ))}
    </ul>
  )
}
