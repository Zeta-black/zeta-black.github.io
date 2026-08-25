import type { ElementType } from 'react'

type Props = {
  children: string
  /** 'word' staggers word by word, 'line' lifts the whole string as one */
  split?: 'word' | 'line'
  as?: ElementType
  className?: string
  /** extra delay before the first word, in steps of 60ms */
  delay?: number
}

/*
 * Masked reveal for headings.
 *
 * Each word sits in a clipping box and starts pushed below it, rotated back a
 * degree or two and blurred. It rises into place as it sharpens, one word
 * after the next. The clip is what sells it: the text emerges from an edge
 * rather than fading in from nothing.
 *
 * The observer in useScrollReveal adds `is-in`, so this uses the same trigger
 * as everything else on the page and stays on one motion system.
 */
export function RevealText({
  children,
  split = 'word',
  as: Tag = 'span',
  className,
  delay = 0,
}: Props) {
  const parts = split === 'word' ? children.split(' ') : [children]

  return (
    <Tag data-reveal="" className={className ? `rt ${className}` : 'rt'} aria-label={children}>
      {parts.map((part, i) => (
        <span className="rt-mask" key={`${part}-${i}`} aria-hidden="true">
          <span className="rt-word" style={{ ['--rt-i' as string]: i + delay }}>
            {part}
          </span>
          {i < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
