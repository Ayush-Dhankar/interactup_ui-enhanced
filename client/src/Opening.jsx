import { useEffect, useState } from 'react'
import './opening.css'

const seenKey = 'interactup-opening'

function shouldShow() {
  try {
    return location.pathname === '/' && !location.hash &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !sessionStorage.getItem(seenKey)
  } catch {
    return false
  }
}

// The routes land on the first strokes of the lettering.
const routes = [
  'M-400 -170 Q-100 -145 16 18',
  'M-370 260 Q-60 45 81 32',
  'M-100 -300 Q85 -50 138 57',
  'M160 380 Q110 130 193 38',
  'M600 -300 Q350 -75 249 40',
  'M740 290 Q442 233 312 18',
  'M780 -70 Q550 -100 366 34',
]

export default function Opening() {
  const [visible, setVisible] = useState(shouldShow)

  useEffect(() => {
    if (!visible) return
    const dismiss = () => setVisible(false)
    try {
      sessionStorage.setItem(seenKey, '1')
    } catch {
      dismiss()
      return
    }
    // Independent of CSS animation completion or the hero loading.
    const timer = window.setTimeout(dismiss, 1380)
    const events = ['keydown', 'wheel', 'touchmove', 'pointerdown']
    events.forEach(name => window.addEventListener(name, dismiss, { passive: true }))
    return () => {
      clearTimeout(timer)
      events.forEach(name => window.removeEventListener(name, dismiss))
    }
  }, [visible])

  if (!visible) return null
  return (
    <div className="iu-opening">
      <svg viewBox="0 0 410 100" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g className="iu-routes">
          {routes.map(d => <path key={d} d={d} pathLength="1" />)}
        </g>
        <g className="iu-word" strokeWidth="9">
          <path pathLength="1" d="M16 18V74 M35 34V74 M35 51C35 29 66 26 66 50V74" />
          <path pathLength="1" d="M81 32H105 M90 21V63Q90 77 105 73" />
          <path pathLength="1" d="M138 57H117C114 26 151 26 150 55H138 M117 57Q121 84 148 70" />
          <path pathLength="1" d="M165 34V74 M165 51Q167 34 182 34" />
          <path pathLength="1" d="M193 38C223 22 232 62 213 73C184 84 178 35 205 34 M223 34V74" />
          <path pathLength="1" d="M269 39C229 13 223 94 269 70 M280 34H302 M289 21V63Q289 77 302 73" />
          <path stroke="var(--iu-primary)" pathLength="1" d="M312 18V53C312 83 352 83 352 53V18" />
          <path stroke="var(--iu-primary)" pathLength="1" d="M366 34V92 M366 54C366 27 401 27 401 54S366 81 366 54" />
        </g>
      </svg>
      <button type="button" onClick={() => setVisible(false)}>Skip intro</button>
    </div>
  )
}
