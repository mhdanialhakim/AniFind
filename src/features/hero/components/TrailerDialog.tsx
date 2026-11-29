import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface TrailerDialogProps {
  /** Controlled component: the parent owns `open` and updates it via `onOpenChange`. */
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  embedUrl: string
}

/**
 * YouTube trailer in a shadcn Dialog.
 * The dialog removes its content from the page when closed,
 * so the iframe is destroyed and the video stops playing.
 */
export function TrailerDialog({
  open,
  onOpenChange,
  title,
  embedUrl,
}: TrailerDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl glass-strong p-0 sm:max-w-4xl">
        <DialogHeader className="px-5 py-4 pr-12">
          <DialogTitle className="font-heading text-xl tracking-wide uppercase">
            {title}
          </DialogTitle>
          <DialogDescription className="sr-only">Official trailer</DialogDescription>
        </DialogHeader>
        <div className="aspect-video w-full bg-black">
          <iframe
            src={embedUrl}
            title={`${title} trailer`}
            className="size-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
