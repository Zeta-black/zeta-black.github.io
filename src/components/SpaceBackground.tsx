import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useMediaQuery'

/*
 * Canvas starfield.
 *
 * Stars and dust live in a 3D box and get projected with a focal length, so
 * moving the camera gives real parallax rather than layers sliding past each
 * other. The camera drifts forward on its own, pushes further on scroll, and
 * sways with the pointer.
 *
 * Two things keep this cheap: the nebula is painted once into an offscreen
 * canvas and then just blitted with an offset, and every glowing dot is a
 * pre-rendered sprite rather than a fresh radial gradient each frame.
 */

const DUST_COLOURS = [
  [139, 92, 246], // violet
  [217, 70, 239], // magenta
  [34, 211, 238], // cyan
  [226, 232, 255], // cool near-white, keeps it from going all violet
] as const

type Star = { x: number; y: number; z: number; r: number; alpha: number; tw: number; ph: number; band: number }
type Dust = { x: number; y: number; z: number; r: number; alpha: number; sprite: number }
type Streak = { x: number; y: number; vx: number; vy: number; life: number; len: number }

function makeGlowSprite(rgb: readonly [number, number, number] | number[], size = 64) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  const [r, gr, b] = rgb
  g.addColorStop(0, `rgba(${r},${gr},${b},0.85)`)
  g.addColorStop(0.35, `rgba(${r},${gr},${b},0.18)`)
  g.addColorStop(1, `rgba(${r},${gr},${b},0)`)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return c
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    // nested function declarations lose the null narrowing above, so bind once here
    const el: HTMLCanvasElement = canvas
    const c2d: CanvasRenderingContext2D = ctx

    let width = 0
    let height = 0
    let dpr = 1

    let stars: Star[] = []
    let dust: Dust[] = []
    const streaks: Streak[] = []
    const sprites = DUST_COLOURS.map((c) => makeGlowSprite(c))
    let nebula: HTMLCanvasElement | null = null

    // camera
    let camX = 0
    let camY = 0
    let camZ = 0
    let targetCamX = 0
    let targetCamY = 0
    let drift = 0
    let scrollZ = 0
    const focal = 340

    let pointerX = 0
    let pointerY = 0
    let hasPointer = false

    function paintNebula() {
      const c = document.createElement('canvas')
      c.width = Math.ceil(width * 1.3)
      c.height = Math.ceil(height * 1.3)
      const n = c.getContext('2d')!
      const blobs = [
        { x: 0.2, y: 0.24, r: 0.6, rgb: '139,92,246', a: 0.11 },
        { x: 0.82, y: 0.66, r: 0.62, rgb: '217,70,239', a: 0.075 },
        { x: 0.58, y: 0.06, r: 0.46, rgb: '34,211,238', a: 0.05 },
        { x: 0.08, y: 0.9, r: 0.54, rgb: '99,102,241', a: 0.06 },
      ]
      for (const b of blobs) {
        const cx = b.x * c.width
        const cy = b.y * c.height
        const rad = Math.min(c.width, c.height) * b.r
        const g = n.createRadialGradient(cx, cy, 0, cx, cy, rad)
        g.addColorStop(0, `rgba(${b.rgb},${b.a})`)
        g.addColorStop(0.45, `rgba(${b.rgb},${b.a * 0.35})`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        n.fillStyle = g
        n.fillRect(0, 0, c.width, c.height)
      }
      nebula = c
    }

    function populate() {
      // density scales with area but is capped so a large monitor stays smooth
      const area = width * height
      const starCount = Math.min(760, Math.round(area / 2900))
      const dustCount = Math.min(120, Math.round(area / 19000))

      /*
       * Three depth bands rather than one cloud. Near stars are bigger,
       * brighter and swing further with the pointer; far ones barely move.
       * That separation is what makes the field feel like a space instead of
       * a texture.
       */
      stars = Array.from({ length: starCount }, (_, i) => {
        const band = i % 3
        return {
          x: (Math.random() - 0.5) * 2800,
          y: (Math.random() - 0.5) * 2800,
          z: Math.random() * 1000,
          r: band === 0 ? Math.random() * 0.45 + 0.2 : band === 1 ? Math.random() * 0.7 + 0.35 : Math.random() * 1.1 + 0.5,
          alpha: band === 0 ? Math.random() * 0.3 + 0.16 : band === 1 ? Math.random() * 0.45 + 0.3 : Math.random() * 0.5 + 0.45,
          tw: 0.006 + Math.random() * 0.02,
          ph: Math.random() * Math.PI * 2,
          band,
        }
      })

      dust = Array.from({ length: dustCount }, () => ({
        x: (Math.random() - 0.5) * 1700,
        y: (Math.random() - 0.5) * 1700,
        z: Math.random() * 1000,
        r: Math.random() * 1.5 + 0.7,
        alpha: Math.random() * 0.45 + 0.25,
        sprite: Math.floor(Math.random() * sprites.length),
      }))
    }

    function resize() {
      /* Stars are one- and two-pixel dots. 1.5x is indistinguishable from
         2x here and costs far less fill rate on a full-screen canvas. */
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      el.width = Math.floor(width * dpr)
      el.height = Math.floor(height * dpr)
      el.style.width = width + 'px'
      el.style.height = height + 'px'
      c2d.setTransform(dpr, 0, 0, dpr, 0, 0)
      paintNebula()
      populate()

    }

    function spawnStreak() {
      const fromLeft = Math.random() > 0.5
      const speed = 7 + Math.random() * 6
      streaks.push({
        x: fromLeft ? -60 : width + 60,
        y: Math.random() * height * 0.55,
        vx: fromLeft ? speed : -speed,
        vy: speed * (0.35 + Math.random() * 0.3),
        life: 1,
        len: 90 + Math.random() * 90,
      })
    }

    function drawFrame(animate: boolean) {
      // ground colour, matches --bg
      c2d.fillStyle = '#07070e'
      c2d.fillRect(0, 0, width, height)

      if (nebula) {
        const ox = -(nebula.width - width) / 2 - camX * 0.02
        const oy = -(nebula.height - height) / 2 - camY * 0.02 - scrollZ * 0.015
        c2d.drawImage(nebula, ox, oy)
      }

      // stars
      c2d.fillStyle = '#e9ecff'
      for (const s of stars) {
        let rel = s.z - camZ
        if (rel < 8) {
          s.z = camZ + 1000
          s.x = (Math.random() - 0.5) * 2600
          s.y = (Math.random() - 0.5) * 2600
          rel = 1000
        } else if (rel > 1000) {
          s.z = camZ + 8
          rel = 8
        }
        // 0.28 for the far band, 1.15 for the near one
        const sway = 0.28 + s.band * 0.44
        const scale = focal / rel
        const px = (s.x - camX * sway) * scale + width / 2
        const py = (s.y - camY * sway) * scale + height / 2
        if (px < -40 || px > width + 40 || py < -40 || py > height + 40) continue

        const twinkle = animate ? 0.45 + 0.55 * Math.sin(drift * s.tw + s.ph) : 0.85
        const alpha = (1 - rel / 1000) * s.alpha * twinkle
        if (alpha <= 0.02) continue
        c2d.globalAlpha = Math.min(1, alpha)
        // a rect, not an arc: at these sizes they are the same picture and this
        // is roughly seven hundred fewer path operations per frame
        const size = Math.min(2.6, Math.max(0.6, s.r * scale * 1.6))
        c2d.fillRect(px - size / 2, py - size / 2, size, size)
      }
      c2d.globalAlpha = 1

      // coloured dust, drawn as sprites and composited additively so
      // overlapping motes brighten rather than stack flat
      c2d.globalCompositeOperation = 'lighter'
      for (const d of dust) {
        if (animate) d.z -= 0.06
        let rel = d.z - camZ
        if (rel < 8) {
          d.z = camZ + 1000
          d.x = (Math.random() - 0.5) * 1700
          d.y = (Math.random() - 0.5) * 1700
          rel = 1000
        } else if (rel > 1000) {
          d.z = camZ + 8
          rel = 8
        }
        const scale = focal / rel
        const px = (d.x - camX * 2.1) * scale + width / 2
        const py = (d.y - camY * 2.1) * scale + height / 2
        const size = Math.min(90, Math.max(6, d.r * scale * 22))
        if (px < -size || px > width + size || py < -size || py > height + size) continue
        c2d.globalAlpha = Math.min(0.9, (1 - rel / 1000) * d.alpha)
        c2d.drawImage(sprites[d.sprite], px - size / 2, py - size / 2, size, size)
      }
      c2d.globalCompositeOperation = 'source-over'
      c2d.globalAlpha = 1

      // shooting stars
      for (let i = streaks.length - 1; i >= 0; i--) {
        const st = streaks[i]
        st.x += st.vx
        st.y += st.vy
        st.life -= 0.008
        if (st.life <= 0 || st.x < -200 || st.x > width + 200 || st.y > height + 200) {
          streaks.splice(i, 1)
          continue
        }
        const mag = Math.hypot(st.vx, st.vy)
        const tailX = st.x - (st.vx / mag) * st.len
        const tailY = st.y - (st.vy / mag) * st.len
        const g = c2d.createLinearGradient(tailX, tailY, st.x, st.y)
        g.addColorStop(0, 'rgba(139,92,246,0)')
        g.addColorStop(0.7, `rgba(167,139,250,${0.5 * st.life})`)
        g.addColorStop(1, `rgba(236,240,255,${0.9 * st.life})`)
        c2d.strokeStyle = g
        c2d.lineWidth = 1.6
        c2d.lineCap = 'round'
        c2d.beginPath()
        c2d.moveTo(tailX, tailY)
        c2d.lineTo(st.x, st.y)
        c2d.stroke()
      }
    }

    // ---- static branch: one frame, no loop, no listeners beyond resize ----
    if (reduced) {
      resize()
      drawFrame(false)
      const onResize = () => {
        resize()
        drawFrame(false)
      }
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    // ---- animated branch ----
    resize()

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX
      pointerY = e.clientY
      hasPointer = true
    }
    const onScroll = () => {
      scrollZ = window.scrollY
    }
    let resizeTimer: number | undefined
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 160)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    let raf = 0
    let running = true
    let sinceStreak = 0

    const tick = () => {
      if (!running) return
      raf = requestAnimationFrame(tick)

      drift += 1
      if (hasPointer) {
        targetCamX = (pointerX - width / 2) * 1.6
        targetCamY = (pointerY - height / 2) * 1.6
      }
      camX += (targetCamX - camX) * 0.045
      camY += (targetCamY - camY) * 0.045

      // forward drift plus however far down the page we are
      const targetZ = drift * 0.22 + scrollZ * 0.55
      camZ += (targetZ - camZ) * 0.07

      sinceStreak++
      if (sinceStreak > 260 && Math.random() < 0.012 && streaks.length < 2) {
        spawnStreak()
        sinceStreak = 0
      }

      drawFrame(true)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        tick()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    tick()

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  return <canvas ref={canvasRef} className="space-bg" aria-hidden="true" />
}
