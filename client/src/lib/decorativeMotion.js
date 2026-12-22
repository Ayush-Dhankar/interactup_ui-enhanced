// Observe only looping decorations. Route transitions and one-shot reveals
// keep their existing timing, including when a view is mounted lazily.
const loops = new Set([
  'ping', 'eq-bounce', 'marquee-left', 'marquee-right', 'hotspot-ping',
  'orbit-slow', 'orbit-reverse', 'arc-dash', 'footer-route', 'booth-float',
  'booth-light', 'circle-travel', 'gallery-connect',
])

export function observeDecorations() {
  if (!window.IntersectionObserver) return
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.toggleAttribute('data-decoration-paused', !entry.isIntersecting)
    }
  })
  const start = ({ animationName, target }) => {
    if (loops.has(animationName)) observer.observe(target)
  }
  const stop = ({ animationName, target }) => {
    if (!loops.has(animationName)) return
    observer.unobserve(target)
    target.removeAttribute('data-decoration-paused')
  }
  document.addEventListener('animationstart', start)
  document.addEventListener('animationcancel', stop)
  return () => {
    document.removeEventListener('animationstart', start)
    document.removeEventListener('animationcancel', stop)
    observer.disconnect()
  }
}
