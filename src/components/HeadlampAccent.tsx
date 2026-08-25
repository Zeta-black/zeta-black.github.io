import { useEffect, useRef } from 'react'
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery'
import { asset } from '../utils/asset'

/*
 * Headlamps in the top corners.
 *
 * This is a straight crop out of the reference image, not a drawing. Every
 * attempt at rendering a lamp in SVG read as illustration, which is exactly
 * what it was. The same crop is used on both sides, mirrored on the right, so
 * the pair is symmetric the way a real car is.
 *
 * The image edges are faded into the page with a mask, since the crop carries
 * the reference's own near-black background and a hard edge would show as a
 * rectangle. Nothing is drawn on top of it: the lamp in the photograph is
 * already lit, and an overlay sweep only read as a grey block sitting on the
 * lens.
 *
 * The pair sits in the header strip, tucked outboard of the brand mark, and
 * lifts away within the first 60px of scroll.
 */

function Lamp({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`lamp lamp-${side}`}>
      <img
        className="lamp-img"
        src={asset('images/hero/headlamp.png')}
        alt=""
        aria-hidden="true"
        decoding="async"
        draggable={false}
      />
    </div>
  )
}

export function HeadlampAccent() {
  const layerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  /* below this there is not enough clear space beside the brand mark for the
     lamp to read as anything, so it stands down */
  const isNarrow = useMediaQuery('(max-width: 1240px)')

  useEffect(() => {
    if (isNarrow) return
    const layer = layerRef.current
    if (!layer) return

    let raf = 0
    let queued = false
    const SPAN = 60

    const apply = () => {
      queued = false
      layer.style.setProperty('--exit', String(Math.min(1, Math.max(0, window.scrollY / SPAN))))
    }
    const onScroll = () => {
      if (queued) return
      queued = true
      raf = requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isNarrow])

  if (isNarrow) return null

  return (
    <div ref={layerRef} className="lamp-layer" data-static={reduced || undefined}>
      <Lamp side="left" />
      <Lamp side="right" />
    </div>
  )
}
