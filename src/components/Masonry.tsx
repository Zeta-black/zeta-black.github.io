import type { ReactNode } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

type Props<T> = {
  items: T[]
  keyOf: (item: T) => string
  render: (item: T) => ReactNode
  /** below this width everything falls back to a single column */
  singleColumnBelow?: number
}

/*
 * Two columns, filled by alternating: first item left, second right, third
 * left, and so on.
 *
 * An earlier version measured every card and dropped each into whichever
 * column was shortest. It balanced the bottoms beautifully and wrecked the
 * reading order, scattering the cards that carry a screenshot down the page.
 * Order matters more here: the list is deliberately sequenced with the
 * screenshots at the front, newest first.
 *
 * Alternating keeps that intact. Read across a row and you get items 1 and 2,
 * then 3 and 4. Each column is a flex stack with a fixed gap, so no space ever
 * opens up between two cards. The only unevenness is at the very bottom, where
 * one column runs a card longer than the other, and that is unavoidable with an
 * odd number of items.
 */
export function Masonry<T>({ items, keyOf, render, singleColumnBelow = 780 }: Props<T>) {
  const single = useMediaQuery(`(max-width: ${singleColumnBelow - 1}px)`)

  if (single) {
    return (
      <div className="masonry is-single">
        {items.map((item) => (
          <div key={keyOf(item)} className="masonry-item">
            {render(item)}
          </div>
        ))}
      </div>
    )
  }

  const left = items.filter((_, i) => i % 2 === 0)
  const right = items.filter((_, i) => i % 2 === 1)

  return (
    <div className="masonry">
      {[left, right].map((col, i) => (
        <div className="masonry-col" key={i}>
          {col.map((item) => (
            <div key={keyOf(item)} className="masonry-item">
              {render(item)}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
