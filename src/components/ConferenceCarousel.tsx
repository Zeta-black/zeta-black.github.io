import { useEffect, useRef, useState } from 'react'
import type { Photo } from '../data/types'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { asset } from '../utils/asset'

type Props = {
  photos: Photo[]
  paused: boolean
  onPhotoOpen: (index: number) => void
}

/** A compact, accessible carousel for conference photographs and certificates. */
export function ConferenceCarousel({ photos, paused, onPhotoOpen }: Props) {
  const reducedMotion = useReducedMotion()
  const hasLoop = photos.length > 1 && !reducedMotion
  const [trackIndex, setTrackIndex] = useState(hasLoop ? 1 : 0)
  const [transitionEnabled, setTransitionEnabled] = useState(true)
  const [manualPause, setManualPause] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const isPaused = paused || manualPause

  const activeIndex = hasLoop
    ? (trackIndex - 1 + photos.length) % photos.length
    : trackIndex % Math.max(photos.length, 1)

  const previous = () => {
    if (photos.length < 2) return
    if (!hasLoop) {
      setTrackIndex((current) => (current - 1 + photos.length) % photos.length)
      return
    }
    setTransitionEnabled(true)
    setTrackIndex((current) => (current <= 0 ? 0 : current - 1))
  }

  const next = () => {
    if (photos.length < 2) return
    if (!hasLoop) {
      setTrackIndex((current) => (current + 1) % photos.length)
      return
    }
    setTransitionEnabled(true)
    setTrackIndex((current) => (current >= photos.length + 1 ? photos.length + 1 : current + 1))
  }

  useEffect(() => {
    setTrackIndex(hasLoop ? 1 : 0)
    setTransitionEnabled(true)
  }, [hasLoop, photos.length])

  useEffect(() => {
    if (isPaused || photos.length < 2) return
    const timer = window.setInterval(() => {
      if (document.hidden) return
      if (!hasLoop) {
        setTrackIndex((current) => (current + 1) % photos.length)
        return
      }
      setTransitionEnabled(true)
      setTrackIndex((current) => (current >= photos.length + 1 ? photos.length + 1 : current + 1))
    }, 2000)
    return () => window.clearInterval(timer)
  }, [hasLoop, isPaused, photos.length])

  useEffect(() => {
    if (transitionEnabled) return
    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setTransitionEnabled(true))
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
    }
  }, [transitionEnabled])

  useEffect(() => {
    if (photos.length < 2) return
    const preloadIndices = [
      (activeIndex + 1) % photos.length,
      (activeIndex - 1 + photos.length) % photos.length,
    ]
    for (const idx of preloadIndices) {
      const img = new Image()
      img.src = asset(photos[idx].src)
    }
  }, [activeIndex, photos])

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (!hasLoop || e.target !== trackRef.current || e.propertyName !== 'transform') return
    if (trackIndex === photos.length + 1) {
      setTransitionEnabled(false)
      setTrackIndex(1)
    } else if (trackIndex === 0) {
      setTransitionEnabled(false)
      setTrackIndex(photos.length)
    }
  }

  const slides = hasLoop
    ? [
        { photo: photos[photos.length - 1], realIndex: photos.length - 1, clone: 'start' as const },
        ...photos.map((photo, realIndex) => ({ photo, realIndex, clone: null })),
        { photo: photos[0], realIndex: 0, clone: 'end' as const },
      ]
    : photos.map((photo, realIndex) => ({ photo, realIndex, clone: null }))

  return (
    <div className="conference-carousel" aria-roledescription="carousel" aria-label="Bhubaneswar conference gallery">
      <div className="conference-viewport">
        <div
          ref={trackRef}
          className="conference-track"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
            transition: transitionEnabled ? undefined : 'none',
          }}
        >
          {slides.map(({ photo, realIndex, clone }) => (
            <button
              key={clone ? `${photo.src}-clone-${clone}` : `${photo.src}-${realIndex}`}
              className="conference-slide"
              onClick={() => onPhotoOpen(realIndex)}
              tabIndex={clone ? -1 : undefined}
              aria-hidden={clone ? true : undefined}
              aria-label={
                clone ? undefined : `Open gallery item ${realIndex + 1} of ${photos.length}: ${photo.alt}`
              }
            >
              <img src={asset(photo.src)} alt={clone ? '' : photo.alt} loading="eager" decoding="async" />
              {photo.caption && <span>{photo.caption}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="conference-controls">
        <button className="carousel-control" onClick={previous} aria-label="Previous gallery item">
          ←
        </button>
        <p aria-live="polite">
          {activeIndex + 1} / {photos.length}
        </p>
        <button
          className="carousel-control carousel-pause"
          onClick={() => setManualPause((value) => !value)}
          aria-pressed={manualPause}
        >
          {manualPause ? 'Play' : 'Pause'}
        </button>
        <button className="carousel-control" onClick={next} aria-label="Next gallery item">
          →
        </button>
      </div>
    </div>
  )
}
