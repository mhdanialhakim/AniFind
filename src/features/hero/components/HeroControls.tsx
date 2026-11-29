import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { padNumber } from '@/lib/utils'

interface HeroControlsProps {
  activeIndex: number
  total: number
  onPrev: () => void
  onNext: () => void
  /** Auto-advance on? (off when the user prefers reduced motion) */
  autoplay: boolean
  autoplayMs: number
  /** Freeze the countdown (hover, trailer open). */
  paused: boolean
}

/** Prev/next buttons, progress line and slide counter ("01 / 05"). */
export function HeroControls({
  activeIndex,
  total,
  onPrev,
  onNext,
  autoplay,
  autoplayMs,
  paused,
}: HeroControlsProps) {
  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <div className="flex gap-3">
        <RoundButton label="Previous anime" onClick={onPrev}>
          <ArrowLeft />
        </RoundButton>
        <RoundButton label="Next anime" onClick={onNext}>
          <ArrowRight />
        </RoundButton>
      </div>

      <HeroProgress
        // A new key per slide remounts the bar, which restarts its animation.
        key={activeIndex}
        activeIndex={activeIndex}
        total={total}
        autoplay={autoplay}
        durationMs={autoplayMs}
        paused={paused}
        onComplete={onNext}
      />

      <p
        className="font-heading text-3xl font-semibold text-primary tabular-nums"
        aria-hidden="true"
      >
        {padNumber(activeIndex + 1)}
        <span className="ml-1 text-base text-foreground/50">/ {padNumber(total)}</span>
      </p>
    </div>
  )
}

/** Circular outline button used for the arrows. */
function RoundButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      aria-label={label}
      className="size-12 rounded-full border-white/25 glass hover:border-primary hover:bg-primary/10 hover:text-primary sm:size-14 dark:bg-transparent dark:hover:bg-primary/10 [&_svg:not([class*='size-'])]:size-5"
    >
      {children}
    </Button>
  )
}

interface HeroProgressProps {
  activeIndex: number
  total: number
  autoplay: boolean
  durationMs: number
  paused: boolean
  onComplete: () => void
}

/**
 * The progress line.
 * With autoplay, its CSS animation IS the timer: when it fills up,
 * `onAnimationEnd` moves to the next slide. Pausing the animation (hover)
 * therefore pauses the slideshow too, perfectly in sync.
 * Without autoplay it simply shows how far through the slides you are.
 */
function HeroProgress({
  activeIndex,
  total,
  autoplay,
  durationMs,
  paused,
  onComplete,
}: HeroProgressProps) {
  return (
    <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-white/15">
      {autoplay ? (
        <div
          className="absolute inset-0 origin-left rounded-full bg-primary"
          style={{
            animation: `hero-progress ${durationMs}ms linear forwards`,
            animationPlayState: paused ? 'paused' : 'running',
          }}
          onAnimationEnd={onComplete}
        />
      ) : (
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-primary transition-[width] duration-500"
          style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
        />
      )}
    </div>
  )
}
