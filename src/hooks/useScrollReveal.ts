import { useEffect } from 'react'
import { useReducedMotion } from './useMediaQuery'

/**
 * Adds `is-in` to any element carrying `data-reveal` once it scrolls into view.
 * One observer for the whole page rather than one per component.
 */
export function useScrollReveal(): void {
  const reduced = useReducedMotion()

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
    )

    nodes.forEach((n) => {
      if (!n.classList.contains('is-in')) observer.observe(n)
    })

    return () => observer.disconnect()
  }, [reduced])
}
