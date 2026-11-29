import type { ReactNode } from 'react'

interface SectionHeadingProps {
  /** Small accent label above the title. */
  eyebrow?: string
  title: string
  /** `ReactNode` = anything React can render: text, elements, or nothing. */
  description?: ReactNode
  /** Used for aria-labelledby on the parent <section>. */
  id?: string
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl space-y-3">
      {eyebrow && (
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-heading text-4xl font-bold tracking-wide uppercase sm:text-5xl"
      >
        {title}
      </h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  )
}
