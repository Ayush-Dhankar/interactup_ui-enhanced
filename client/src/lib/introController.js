/**
 * Lightweight session-scoped intro sequence coordinator so Opening.jsx,
 * Hero.jsx, HeroGlobe.jsx, and Sidebar.jsx stay synchronized without
 * duplicate globes, layout shifts, or permanent scroll locking.
 *
 * Timeline (total 4.5s):
 *   0.0 - 1.2s : 'logo'    — Converging particles + InteractUp stroke reveal
 *   1.2 - 2.0s : 'globe'   — Fullscreen globe zooms in & rotates toward India
 *   2.0 - 3.5s : 'arcs'    — 11 global hubs illuminate & curved arcs draw in
 *   3.5 - 4.5s : 'handoff' — Globe glides seamlessly to Hero slot; copy reveals
 *   4.5s+      : 'done'    — Fully interactive ambient motion
 */

const SEEN_KEY = 'interactup-opening-v3'
const EVENT_NAME = 'iu-intro-phase'

let currentPhase = 'idle'

export function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  try {
    return (
      window.location.pathname === '/' &&
      !window.location.hash &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !window.sessionStorage.getItem(SEEN_KEY)
    )
  } catch {
    return false
  }
}

export function markIntroSeen() {
  try {
    window.sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Ignore storage restrictions.
  }
}

export function getIntroPhase() {
  return currentPhase
}

export function emitIntroPhase(phase) {
  currentPhase = phase
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: phase }))
  }
}

export function subscribeIntroPhase(handler) {
  if (typeof window === 'undefined') return () => {}
  const listener = (e) => handler(e.detail)
  window.addEventListener(EVENT_NAME, listener)
  return () => window.removeEventListener(EVENT_NAME, listener)
}
