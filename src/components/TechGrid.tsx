import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Tech } from '../data/types'
import { asset } from '../utils/asset'

type Active = { tech: Tech; el: HTMLElement; viaPointer: boolean } | null

const PANEL_W = 296
const GAP = 16

/**
 * How long the pointer has to rest on a tile before its panel opens.
 * Long enough that the boundary has visibly landed first, short enough that it
 * does not feel like the page is thinking about it.
 */
const DWELL = 620

/*
 * Technology tiles.
 *
 * The interaction is staged on purpose. The cursor reaches the tile, the tile's
 * own boundary lights and its icon takes on its brand colour, and only once
 * that has settled does the panel grow out of the tile. Leaving reverses it.
 *
 * One panel is shared by the whole grid, parked against the active tile,
 * clamped to the viewport and flipped above when there is no room below.
 * Tap opens it too, so this works on a phone where there is no hover.
 */
export function TechGrid({ items }: { items: Tech[] }) {
  const [active, setActive] = useState<Active>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const [pos, setPos] = useState({ left: 0, top: 0, originX: '50%', originY: '0%' })

  const cancelPending = () => window.clearTimeout(timer.current)

  const openAfterDwell = useCallback((tech: Tech, el: HTMLElement) => {
    cancelPending()
    timer.current = window.setTimeout(() => setActive({ tech, el, viaPointer: true }), DWELL)
  }, [])

  const openNow = useCallback((tech: Tech, el: HTMLElement, viaPointer: boolean) => {
    cancelPending()
    setActive({ tech, el, viaPointer })
  }, [])

  const close = useCallback(() => {
    cancelPending()
    setActive(null)
  }, [])

  useEffect(() => cancelPending, [])

  /** Measure the tile and park the panel against it, clamped to the viewport. */
  const place = useCallback(() => {
    if (!active || !panelRef.current) return
    const rect = active.el.getBoundingClientRect()
    const panelH = panelRef.current.offsetHeight
    const vw = document.documentElement.clientWidth
    const vh = window.innerHeight
    const width = Math.min(PANEL_W, vw - 24)

    let left = rect.left + rect.width / 2 - width / 2
    left = Math.max(12, Math.min(left, vw - width - 12))

    const below = rect.bottom + GAP
    const flip = below + panelH > vh - 12 && rect.top - GAP - panelH > 12
    const top = flip ? rect.top - GAP - panelH : Math.min(below, vh - panelH - 12)

    setPos({
      left,
      top,
      originX: `${rect.left + rect.width / 2 - left}px`,
      originY: flip ? '100%' : '0%',
    })
  }, [active])

  useLayoutEffect(place, [place])

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    /*
     * If the page moves under a resting pointer the panel no longer belongs to
     * anything, so dismiss it. Keyboard focus is the exception: focusing a tile
     * scrolls it into view, and closing there would shut the panel the instant
     * it opened, so it follows the tile instead.
     */
    const onViewportMove = active.viaPointer ? close : place
    window.addEventListener('scroll', onViewportMove, { passive: true })
    window.addEventListener('wheel', onViewportMove, { passive: true })
    window.addEventListener('resize', onViewportMove)
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onViewportMove)
      window.removeEventListener('wheel', onViewportMove)
      window.removeEventListener('resize', onViewportMove)
      document.removeEventListener('keydown', onKey)
    }
  }, [active, close, place])

  return (
    <>
      <ul className="tech-grid">
        {items.map((tech, i) => {
          const isActive = active?.tech.name === tech.name
          return (
            <li key={tech.name} style={{ ['--tile-index' as string]: i }}>
              <button
                type="button"
                className={isActive ? 'tech-tile is-active' : 'tech-tile'}
                style={{ ['--tint' as string]: tech.tint }}
                aria-expanded={isActive}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') openAfterDwell(tech, e.currentTarget)
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') close()
                }}
                onFocus={(e) => openNow(tech, e.currentTarget, false)}
                onBlur={close}
                onClick={(e) => {
                  if (isActive) close()
                  else openNow(tech, e.currentTarget, false)
                }}
              >
                <span className="tech-tile-sheen" aria-hidden="true" />
                <span className="tech-tile-edge" aria-hidden="true" />
                <span
                  className="tech-icon"
                  aria-hidden="true"
                  style={{ ['--icon' as string]: `url("${asset(`images/tech/${tech.icon}`)}")` }}
                />
                <span className="tech-name">{tech.name}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {active && (
        <div
          ref={panelRef}
          className="tech-panel"
          role="tooltip"
          style={{
            left: pos.left,
            top: pos.top,
            width: Math.min(PANEL_W, document.documentElement.clientWidth - 24),
            ['--origin-x' as string]: pos.originX,
            ['--origin-y' as string]: pos.originY,
            ['--tint' as string]: active.tech.tint,
          }}
        >
          <div className="tech-panel-head">
            <span
              className="tech-panel-icon"
              aria-hidden="true"
              style={{ ['--icon' as string]: `url("${asset(`images/tech/${active.tech.icon}`)}")` }}
            />
            <div>
              <p className="tech-panel-kicker">{active.tech.context}</p>
              <h4 className="tech-panel-title">{active.tech.name}</h4>
            </div>
          </div>
          <p className="tech-panel-body">{active.tech.note}</p>
        </div>
      )}
    </>
  )
}
