import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const TRANSITION_DURATION = 1150
const TRANSITION_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

function getClickOrigin(event) {
  const el = event?.currentTarget
  if (el && typeof el.getBoundingClientRect === 'function') {
    const rect = el.getBoundingClientRect()
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
  }
  if (typeof event?.clientX === 'number' && (event.clientX !== 0 || event.clientY !== 0)) {
    return { x: event.clientX, y: event.clientY }
  }
  return { x: window.innerWidth - 140, y: 32 }
}

/**
 * Renders two understated expanding ripple rings aligned to the theme wave
 * frontier — a subtle nod to InteractUp's global voice-network motif.
 */
function spawnRippleRings(x, y, endRadius, nextTheme) {
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  layer.style.position = 'fixed'
  layer.style.inset = '0'
  layer.style.zIndex = '10000'
  layer.style.pointerEvents = 'none'
  layer.style.overflow = 'hidden'
  document.body.appendChild(layer)

  const ringColor =
    nextTheme === 'dark'
      ? 'rgba(255, 255, 255, 0.52)'
      : 'rgba(29, 78, 216, 0.42)'
  const echoColor =
    nextTheme === 'dark'
      ? 'rgba(212, 212, 216, 0.24)'
      : 'rgba(8, 145, 178, 0.24)'

  const makeRing = (sizePx, borderColor, borderWidth, delay, opacityPeak) => {
    const ring = document.createElement('span')
    ring.style.position = 'absolute'
    ring.style.left = `${x}px`
    ring.style.top = `${y}px`
    ring.style.width = `${sizePx}px`
    ring.style.height = `${sizePx}px`
    ring.style.borderRadius = '9999px'
    ring.style.border = `${borderWidth}px solid ${borderColor}`
    ring.style.boxShadow =
      nextTheme === 'dark'
        ? '0 0 22px rgba(255, 255, 255, 0.16)'
        : '0 0 22px rgba(29, 78, 216, 0.14)'
    ring.style.transform = 'translate(-50%, -50%) scale(0)'
    ring.style.opacity = '0'
    ring.style.willChange = 'transform, opacity'
    layer.appendChild(ring)

    ring.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0)', opacity: opacityPeak },
        { transform: 'translate(-50%, -50%) scale(0.72)', opacity: opacityPeak * 0.72, offset: 0.7 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 },
      ],
      {
        duration: TRANSITION_DURATION,
        delay,
        easing: TRANSITION_EASE,
        fill: 'forwards',
      }
    )
  }

  const diameter = endRadius * 2
  makeRing(diameter, ringColor, 1.75, 0, 0.9)
  makeRing(diameter * 0.92, echoColor, 1, 110, 0.7)

  window.setTimeout(() => {
    layer.remove()
  }, TRANSITION_DURATION + 220)
}

function runFallbackSweep(x, y, endRadius, nextTheme, applyTheme) {
  const veil = document.createElement('div')
  veil.setAttribute('aria-hidden', 'true')
  veil.style.position = 'fixed'
  veil.style.inset = '0'
  veil.style.zIndex = '9999'
  veil.style.pointerEvents = 'none'
  veil.style.background = nextTheme === 'dark' ? '#050506' : '#EBF0F9'
  veil.style.clipPath = `circle(0px at ${x}px ${y}px)`
  veil.style.transition = `clip-path ${TRANSITION_DURATION - 150}ms ${TRANSITION_EASE}, opacity 360ms ease`
  document.body.appendChild(veil)

  spawnRippleRings(x, y, endRadius, nextTheme)

  requestAnimationFrame(() => {
    veil.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`
  })

  window.setTimeout(() => {
    applyTheme(nextTheme)
    veil.style.opacity = '0'
    window.setTimeout(() => veil.remove(), 380)
  }, TRANSITION_DURATION - 170)
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark') {
      return 'dark'
    }
    return 'light'
  })
  const themeRef = useRef(theme)
  themeRef.current = theme
  const busyRef = useRef(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('interactup-theme', theme)
    } catch {
      // ignore storage restrictions
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#050506' : '#EBF0F9')
    }
  }, [theme])

  const toggleTheme = useCallback((event) => {
    const nextTheme = themeRef.current === 'light' ? 'dark' : 'light'

    const applyTheme = (value) => {
      document.documentElement.dataset.theme = value
      themeRef.current = value
      setTheme(value)
    }

    if (typeof window === 'undefined' || busyRef.current) {
      if (!busyRef.current) applyTheme(nextTheme)
      return
    }

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      applyTheme(nextTheme)
      return
    }

    const { x, y } = getClickOrigin(event)
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    // Slow, silky circular View Transition paired with subtle voice-ripple rings
    if (typeof document.startViewTransition === 'function') {
      busyRef.current = true
      const root = document.documentElement
      root.classList.add('iu-theme-transitioning')

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          applyTheme(nextTheme)
        })
      })

      transition.ready
        .then(() => {
          spawnRippleRings(x, y, endRadius, nextTheme)
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: TRANSITION_DURATION,
              easing: TRANSITION_EASE,
              pseudoElement: '::view-transition-new(root)',
            }
          )
        })
        .catch(() => {})

      transition.finished.finally(() => {
        root.classList.remove('iu-theme-transitioning')
        busyRef.current = false
      })
      return
    }

    // Fallback expanding circle + ripple rings
    busyRef.current = true
    runFallbackSweep(x, y, endRadius, nextTheme, (value) => {
      applyTheme(value)
      window.setTimeout(() => {
        busyRef.current = false
      }, 380)
    })
  }, [])

  return { theme, setTheme, toggleTheme }
}
