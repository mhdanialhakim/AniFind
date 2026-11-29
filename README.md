# AniFind

An anime discovery site, built as a React learning project. It uses data from
[Jikan Edge](https://jikan.lucashdo.com), an unofficial MyAnimeList API that needs no key.

**Stack:** React 19 · Vite · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui ·
React Router · TanStack Query · ESLint · Prettier

## Features

- **Home page:**
  - A full-screen hero slider of this season's 5 most popular anime, with autoplay, thumbnails, and a trailer popup.
  - Below it, a grid of community recommendations.
- **Top Anime page** (`/top`): MyAnimeList rankings, 5 cards per row.
  - Tabs: All, Airing, Upcoming, Popular, Favorites.
  - The list loads more as you scroll.
- **Search:** a dialog that searches anime by title as you type. Open it with the
  navbar icon, `Ctrl+K` or `/`.
- **Polish:**
  - Dark glassmorphism design with responsive layouts.
  - Loading skeletons, plus error states with retry.
  - Respects the "reduce motion" accessibility setting.

---

## Setup

You need **Node.js 22.22 or newer** (`node -v` to check).

```bash
# 1. Install dependencies
npm install

# 2. Create your local env file from the example
cp .env.example .env        # macOS / Linux / Git Bash
copy .env.example .env      # Windows PowerShell / cmd

# 3. Start the dev server
npm run dev
```

Then open http://localhost:5173.

### Environment variables

| Variable            | Example                         | What it's for               |
| ------------------- | ------------------------------- | --------------------------- |
| `VITE_API_BASE_URL` | `https://jikan.lucashdo.com/v1` | Base URL for every API call |

Vite only exposes variables that start with `VITE_` to the browser.
`.env` is git-ignored; `.env.example` is the committed template.
Restart `npm run dev` after changing `.env`.

---

## Scripts

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Start the dev server with hot reload                          |
| `npm run build`        | Type-check (`tsc -b`) and build for production into `dist/`   |
| `npm run preview`      | Serve the production build locally                            |
| `npm run lint`         | Run ESLint                                                    |
| `npm run typecheck`    | Run the TypeScript compiler only (no build)                   |
| `npm run format`       | Format every file with Prettier (also sorts Tailwind classes) |
| `npm run format:check` | Check formatting without changing files                       |

---

## Folder structure

```
src/
├── components/
│   ├── ui/            shadcn/ui components (generated, see below)
│   ├── layout/        App shell: Layout, Navbar, MobileNav, Footer, navLinks
│   └── common/        Small shared pieces: GlassPanel, StarRating, ErrorState,
│                      EmptyState, SectionHeading, Logo
├── features/          One folder per feature, each self-contained:
│   ├── hero/
│   │   ├── api/         Plain async functions that call the API (no React)
│   │   ├── hooks/       Custom hooks: useFeaturedAnime (data), useHeroSlider (state)
│   │   ├── components/  The hero's UI pieces
│   │   ├── types.ts     TypeScript types for the API responses
│   │   └── utils.ts     Helpers only this feature uses
│   ├── recommendations/ Same shape: api/, hooks/, components/, types.ts
│   ├── search/          Search dialog (navbar icon, Ctrl+K or "/")
│   └── top-anime/       Top Anime page: ranking grid with filter tabs
├── hooks/             Hooks shared by several features (usePrefersReducedMotion,
│                      useDebouncedValue, useInView)
├── lib/
│   ├── api-client.ts  fetch() wrapper: base URL, errors, request throttle
│   ├── query-client.ts TanStack Query setup: caching + retry rules
│   ├── types.ts       The API envelope shared by all endpoints ({ data, meta })
│   └── utils.ts       cn(), MAL links/images and formatting helpers
├── pages/             One component per route (HomePage, TopAnimePage, NotFoundPage)
├── routes/router.tsx  The route table
├── App.tsx            Providers (TanStack Query, Router)
├── main.tsx           Entry point: mounts <App /> into index.html
└── index.css          Tailwind, theme colours, fonts, glass utilities
```

**Why feature folders?** Everything about the hero lives in `features/hero/`.
When you add a "Seasonal" page later, its code goes in `features/seasonal/`
and doesn't get tangled with the rest. Pages stay thin: they just arrange
feature sections.

**How data flows:**

```
api/fetchFeaturedAnime.ts  ->  hooks/useFeaturedAnime.ts  ->  components/HeroSection.tsx
 (fetch + types)               (useQuery: caching,             (renders loading / error /
                                retries, loading state)         empty / success)
```

### Styling notes

- **Theme:** colours are CSS variables in `src/index.css`. The single accent
  colour is `--primary` (cyan/teal), used as `bg-primary`, `text-primary`, etc.
- **Glass:** use the `glass` / `glass-strong` utilities or the `<GlassPanel>`
  component instead of repeating `bg-white/5 backdrop-blur border...` everywhere.
- **Fonts:** Inter (body), Oswald (titles, `font-heading`) and Sora (the logo,
  `font-logo`), loaded from Google Fonts in `index.html`.
- **Motion:** if the OS asks for reduced motion, CSS transitions are cut and the
  hero slider stops auto-playing.

### shadcn/ui components

Files in `src/components/ui/` are generated by the shadcn CLI and are yours to
edit, but it's best to leave them as they are and style them through `className`.
To add another component:

```bash
npx shadcn@latest add tooltip
```

---

## How to add a new page

Example: a "Seasonal" page at `/seasonal`. (The finished Top Anime page,
`src/pages/TopAnimePage.tsx` + `src/features/top-anime/`, is a full example to compare with.)

**1. Create the page component** in `src/pages/SeasonalPage.tsx`:

```tsx
export function SeasonalPage() {
  return (
    // pt-32 leaves room for the fixed navbar
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-20">
      <h1 className="font-heading text-5xl font-bold uppercase">Seasonal</h1>
    </section>
  )
}
```

**2. Register the route** in `src/routes/router.tsx`, inside `children`
(above the `*` catch-all):

```tsx
import { SeasonalPage } from '@/pages/SeasonalPage'

children: [
  { index: true, element: <HomePage /> },
  { path: 'top', element: <TopAnimePage /> },
  { path: 'seasonal', element: <SeasonalPage /> },   // <- new
  { path: '*', element: <NotFoundPage /> },
],
```

The page now renders inside `Layout`, so it gets the navbar and footer automatically.

**3. Link to it.** Add `{ label: 'Seasonal', to: '/seasonal' }` to
`src/components/layout/navLinks.ts`; the desktop and mobile menus both read
from that list.

**4. If it needs data,** add a feature folder:

```
src/features/seasonal/
  api/fetchSeasonNow.ts          // apiGet<ApiResponse<AnimeListItem[]>>('/seasons/now')
  hooks/useSeasonNow.ts          // useQuery({ queryKey: ['anime', 'season', 'now'], ... })
  components/SeasonalGrid.tsx    // handles isPending / isError / empty / data
  types.ts                       // or reuse AnimeListItem / Anime from features/hero/types
```

Tip: give every query a unique `queryKey`. Two components using the same key
share one request and one cache entry.

Note: Jikan Edge list endpoints take `page` but **not** `limit` (sending `limit`
returns a 400). Each page has a fixed size; read `meta.pagination.hasNextPage`.

---

## API & rate limits

AniFind uses [Jikan Edge](https://jikan.lucashdo.com/docs), a community-run,
unofficial MyAnimeList API. (The original Jikan API it replaced is no longer in service.)
It has the same route names as Jikan v4, but responses differ:

- Every response is `{ data, meta }`; fields are camelCase (`malId`, `titleEnglish`).
- Pagination lives in `meta.pagination` (`page`, `hasNextPage`). There is no `limit`.
- Errors are `{ error: { code, message } }`; the app shows that message.
- List endpoints like `GET /seasons/now` return short items (no synopsis or trailer),
  so the **hero makes 1 + 5 requests**: the current season's list (~200 anime, one
  response), then `GET /anime/{id}` for the 5 picked. It picks the 5 with the most
  MAL members, preferring shows that started this season over long-runners carried
  over from earlier seasons (`continuing: true`, e.g. One Piece). See
  `features/hero/api/fetchFeaturedAnime.ts`.
- **Search** uses `GET /anime?q=...&page=N` (50 results per page, most members first).
  To keep requests low:
  - **Debounce:** the request waits until typing pauses for 400 ms (`useDebouncedValue`).
  - **Minimum length:** it needs at least 3 characters. An empty `q` would be a 400 anyway.
  - **Cancelled requests:** an outdated request is aborted when the query changes.
  - **Lazy loading:** more results load as you scroll to the end of the list (IntersectionObserver).

  See `features/search/`.

- **Top Anime** (`/top`) uses `GET /top/anime?page=N&filter=...`, 50 per page. The ranking
  has thousands of pages, so it can't all be loaded: the first 3 pages (150 anime) load
  automatically as you scroll, then a "Load more" button takes over so the footer stays
  reachable. The API sends no rank number, so the app counts it (page 2 starts at #51).
  The tab is kept in the URL (`/top?filter=airing`). See `features/top-anime/`.
- Recommendations come with small thumbnail images and no links, so the app builds
  MyAnimeList links itself and swaps thumbnails for large images (`lib/utils.ts`).

**Rate limits:** about 30 requests per 10 seconds and 60 per minute, per IP.
The server also caches data for ~6 hours. AniFind stays well inside that by:

- **Caching:** data stays fresh for 10 minutes (`staleTime`), so moving around
  the app doesn't refetch.
- **Throttling:** `api-client.ts` spaces requests at least 200 ms apart.
- **Retrying smartly:** 429 (rate limited), 5xx and network errors retry up to
  3 times. After a 429 it waits as long as the server's `Retry-After` header says;
  otherwise the delays grow (1 s → 2 s → 4 s). 400s and 404s don't retry.
- **Loading less:** recommendations arrive 100 per API page; the app shows 12 at a
  time and only requests the next page when needed.

Open the TanStack Query Devtools (the flower button, bottom-left, dev only) to
watch queries, their status and the cache.

---

## Credits

Anime data comes from [Jikan Edge](https://jikan.lucashdo.com), a community-run
unofficial API for [MyAnimeList](https://myanimelist.net). AniFind is a personal
learning project and isn't affiliated with MyAnimeList. Posters and titles belong
to their respective owners.
