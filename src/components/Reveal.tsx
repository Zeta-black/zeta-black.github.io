import type { CSSProperties, ElementType, ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** staggers the transition, roughly 60ms per step */
  delay?: number
  as?: ElementType
  className?: string
  style?: CSSProperties
}

/** Marks a block to fade and lift in once it reaches the viewport. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className, style }: Props) {
  return (
    <Tag
      data-reveal=""
      className={className ? `reveal ${className}` : 'reveal'}
      style={{ ...style, ['--reveal-delay' as string]: `${delay * 60}ms` }}
    >
      {children}
    </Tag>
  )
}
