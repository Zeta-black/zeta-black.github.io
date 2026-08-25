import { useEffect, useRef } from 'react'
import { useIsTouch, useReducedMotion } from '../hooks/useMediaQuery'

/** Anything the cursor should react to. */
const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, summary, [data-cursor]'

/*
 * Orange pointer, three parts.
 *
 *   dot   a small hard disc that tracks almost exactly
 *   halo  a soft glow trailing behind it, so movement has weight
 *   ring  a boundary that stays hidden until the pointer meets something
 *         interactive, then snaps onto that element's shape
 *
 * The ring is the first thing that reacts. It lands on the element, and only
 * after it settles does whatever popup belongs to that element open. That
 * ordering is what makes the interaction feel deliberate rather than twitchy.
 *
 * Never mounts on touch devices or under reduced motion, so the native cursor
 * is left alone there.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLCanvasElement>(null)
  const isTouch = useIsTouch()
  const reduced = useReducedMotion()
  const enabled = !isTouch && !reduced

  useEffect(() => {
    if (!enabled) return
    const dot = dotRef.current
    const halo = haloRef.current
    const ring = ringRef.current
    const trailCanvas = trailRef.current
    if (!dot || !halo || !ring || !trailCanvas) return

    const tctx = trailCanvas.getContext('2d')
    if (!tctx) return

    let dpr = 1
    const sizeTrail = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      trailCanvas.width = Math.floor(window.innerWidth * dpr)
      trailCanvas.height = Math.floor(window.innerHeight * dpr)
      trailCanvas.style.width = window.innerWidth + 'px'
      trailCanvas.style.height = window.innerHeight + 'px'
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    sizeTrail()

    /* a short chain of points, each chasing the one in front of it */
    const TRAIL = 16
    const trail = Array.from({ length: TRAIL }, () => ({ x: 0, y: 0 }))

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let dotX = x
    let dotY = y
    let haloX = x
    let haloY = y

    // ring geometry, eased towards whatever it is currently locked to
    let ringX = x
    let ringY = y
    let ringW = 30
    let ringH = 30
    let ringR = 999

    let target: HTMLElement | null = null
    let visible = false

    document.body.classList.add('has-custom-cursor')

    const show = () => {
      if (visible) return
      visible = true
      dot.classList.add('is-visible')
      halo.classList.add('is-visible')
    }
    const hide = () => {
      visible = false
      dot.classList.remove('is-visible')
      halo.classList.remove('is-visible')
      ring.classList.remove('is-locked')
      target = null
    }

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      show()
    }

    const onOver = (e: PointerEvent) => {
      const found = (e.target as Element | null)?.closest?.(INTERACTIVE) as HTMLElement | null
      if (found === target) return
      target = found
      if (found) {
        // seed the ring at the pointer so it visibly travels onto the element
        ring.classList.add('is-locked')
        dot.classList.add('is-engaged')
      } else {
        ring.classList.remove('is-locked')
        dot.classList.remove('is-engaged')
      }
    }

    const onDown = () => dot.classList.add('is-down')
    const onUp = () => dot.classList.remove('is-down')
    const onResize = () => sizeTrail()

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    window.addEventListener('resize', onResize)

    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)

      dotX += (x - dotX) * 0.62
      dotY += (y - dotY) * 0.62

      /*
       * Trail: the head follows the pointer, every later point eases toward
       * the one ahead of it. Drawn as a tapering warm line, and suppressed
       * while the ring is locked so it does not fight the boundary.
       */
      trail[0].x += (x - trail[0].x) * 0.5
      trail[0].y += (y - trail[0].y) * 0.5
      for (let i = 1; i < TRAIL; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.34
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.34
      }
      tctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      if (visible && !target) {
        tctx.lineCap = 'round'
        tctx.lineJoin = 'round'
        for (let i = 1; i < TRAIL; i++) {
          const f = (TRAIL - i) / TRAIL
          tctx.strokeStyle = `rgba(255, 179, 71, ${f * 0.22})`
          tctx.lineWidth = f * 5
          tctx.beginPath()
          tctx.moveTo(trail[i - 1].x, trail[i - 1].y)
          tctx.lineTo(trail[i].x, trail[i].y)
          tctx.stroke()
        }
      }
      haloX += (x - haloX) * 0.16
      haloY += (y - haloY) * 0.16

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`
      halo.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%)`

      // ring chases either the element it is locked to, or the pointer
      let tx = x
      let ty = y
      let tw = 30
      let th = 30
      let tr = 999
      if (target && target.isConnected) {
        const r = target.getBoundingClientRect()
        tx = r.left + r.width / 2
        ty = r.top + r.height / 2
        tw = r.width + 12
        th = r.height + 12
        tr = parseFloat(getComputedStyle(target).borderRadius) || 10
        tr = Math.min(tr + 6, Math.min(tw, th) / 2)
      }

      // fast enough to settle inside the delay before the popup opens
      const k = 0.32
      ringX += (tx - ringX) * k
      ringY += (ty - ringY) * k
      ringW += (tw - ringW) * k
      ringH += (th - ringH) * k
      // corner radius is snapped rather than eased: easing it just leaves the
      // boundary looking like a circle for the first few frames
      ringR = tr

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      ring.style.width = `${ringW}px`
      ring.style.height = `${ringH}px`
      ring.style.borderRadius = `${ringR}px`
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      window.removeEventListener('resize', onResize)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <canvas ref={trailRef} className="cursor-trail" aria-hidden="true" />
      <div ref={haloRef} className="cursor-halo" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
