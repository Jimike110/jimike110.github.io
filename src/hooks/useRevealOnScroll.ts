import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Adds `.is-in` to every [data-reveal] element as it enters the viewport.
 * Re-runs on navigation so newly mounted pages are observed too.
 */
export function useRevealOnScroll() {
  const { pathname } = useLocation()

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!nodes.length) return

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [pathname])
}
