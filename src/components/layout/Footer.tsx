import { Logo } from '@/components/common/Logo'

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row">
        <Logo className="text-xl" />
        <p className="text-center">
          Anime data from{' '}
          <a
            href="https://jikan.lucashdo.com"
            target="_blank"
            rel="noreferrer"
            className="text-foreground/80 underline-offset-4 hover:text-primary hover:underline"
          >
            Jikan Edge
          </a>
          , an unofficial{' '}
          <a
            href="https://myanimelist.net"
            target="_blank"
            rel="noreferrer"
            className="text-foreground/80 underline-offset-4 hover:text-primary hover:underline"
          >
            MyAnimeList
          </a>{' '}
          API.
        </p>
      </div>
    </footer>
  )
}
