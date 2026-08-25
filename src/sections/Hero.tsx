import { useMemo } from 'react'
import { profile } from '../data/profile'

/**
 * One seamless sine path across a 2000-unit tile.
 *
 * The SVG is drawn at 200% width and slid left by half, so a wavelength that
 * divides 1000 exactly lands back on itself and the loop is invisible.
 */
function sinePath(amp: number, wavelength: number, cy: number, phase: number) {
  const width = 2000
  let d = ''
  for (let x = 0; x <= width; x += 8) {
    const y = cy + amp * Math.sin((2 * Math.PI * x) / wavelength + phase)
    d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)} `
  }
  return d.trim()
}

/*
 * Hero. The name stays on the left, which is how this portfolio has always
 * read, and the signal traces run behind it.
 *
 * These are the same flowing sines the site opened with originally. Four of
 * them at different wavelengths and speeds, so they drift in and out of phase
 * and the pattern never repeats in any way you can catch. Recoloured to the
 * current palette and glowing, but structurally the same effect.
 */
export function Hero() {
  const waves = useMemo(
    () => [
      { d: sinePath(58, 500, 300, 0), className: 'wave wave-1' },
      { d: sinePath(96, 1000, 330, Math.PI / 2), className: 'wave wave-2' },
      { d: sinePath(34, 250, 286, 0), className: 'wave wave-3' },
      { d: sinePath(72, 500, 348, Math.PI), className: 'wave wave-4' },
    ],
    [],
  )

  return (
    <section className="hero" id="hero">
      <div className="scope" aria-hidden="true">
        <svg className="scope-svg" viewBox="0 0 2000 600" preserveAspectRatio="none">
          <defs>
            <filter id="wave-glow" x="-10%" y="-60%" width="120%" height="220%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {waves.map((w) => (
            <path key={w.className} d={w.d} className={w.className} filter="url(#wave-glow)" />
          ))}
        </svg>
      </div>

      <div className="container hero-inner">
        <p className="hero-pre">
          <span className="hero-pre-mark">//</span> hello world
        </p>

        <h1 className="hero-name" aria-label={profile.name}>
          {profile.nameLines.map((line, i) => (
            <span key={line} className="hero-name-mask" aria-hidden="true">
              <span className="hero-name-line" style={{ animationDelay: `${0.22 + i * 0.13}s` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-focus">{profile.focus}</p>

        <div className="hero-cta">
          <a className="btn btn-primary" href="#projects">
            View projects
          </a>
          <a className="btn btn-ghost" href="#experience">
            What I am working on
          </a>
        </div>
      </div>
    </section>
  )
}
