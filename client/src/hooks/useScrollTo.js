import { useCallback } from 'react'

/**
 * Unified scroll helper that routes through the active Lenis instance
 * on desktop (when present) and falls back to native smooth scroll.
 */
export function useScrollTo() {
  return useCallback((target, { offset = -88 } = {}) => {
    if (typeof window === 'undefined') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (!el) return

    const lenis = window.__interactupLenis
    if (lenis && typeof lenis.scrollTo === 'function' && !reduce) {
      lenis.scrollTo(el, { offset, duration: 1.05 })
      return
    }

    const top = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduce ? 'auto' : 'smooth',
    })
  }, [])
}
