import { useCallback, useEffect, useRef, useState } from 'react'
import { emitIntroPhase, markIntroSeen, shouldPlayIntro } from '@/lib/introController'
import './opening.css'

// Six outer community nodes lighting up after the first two voices meet
const OUTER_NODES = [
  { x: 112, y: 110, d: 520 },
  { x: 205, y: 58, d: 580 },
  { x: 298, y: 110, d: 640 },
  { x: 298, y: 206, d: 700 },
  { x: 205, y: 256, d: 760 },
  { x: 112, y: 206, d: 820 },
]

// Cross-links uniting the interaction constellation
const CONSTELLATION_LINKS = [
  'M205 158 L112 110',
  'M205 158 L205 58',
  'M205 158 L298 110',
  'M205 158 L298 206',
  'M205 158 L205 256',
  'M205 158 L112 206',
  'M112 110 L205 58 L298 110 L298 206 L205 256 L112 206 Z',
]

export default function Opening() {
  const [active, setActive] = useState(() => shouldPlayIntro())
  const [logoVisible, setLogoVisible] = useState(active)
  const [stage, setStage] = useState(() => (active ? 'interact' : 'done'))
  const timersRef = useRef([])
  const finishedRef = useRef(false)

  const finishIntro = useCallback((skipped = false) => {
    if (finishedRef.current) return
    finishedRef.current = true
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
    document.body.style.overflow = ''
    setLogoVisible(false)
    setStage('done')
    setActive(false)
    emitIntroPhase(skipped ? 'skip' : 'done')
  }, [])

  useEffect(() => {
    if (!active) {
      emitIntroPhase('done')
      return undefined
    }

    markIntroSeen()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // 0.0 - 1.25s : Interaction — two nodes meet, ripple & form a connected network
    emitIntroPhase('logo')

    // 1.20 - 2.35s : Constellation sweeps into the crisp InteractUp lettering
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('wordmark')
      }, 1200)
    )

    // 2.30 - 3.00s : Cross-fade InteractUp overlay into the emerging globe
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('globe')
        emitIntroPhase('globe')
      }, 2350)
    )

    // Unmount overlay once fade-out completes
    timersRef.current.push(
      window.setTimeout(() => {
        setLogoVisible(false)
      }, 2800)
    )

    // 3.00 - 4.10s : Global markers illuminate & arcs draw across continents
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('arcs')
        emitIntroPhase('arcs')
      }, 3050)
    )

    // 4.10 - 5.05s : Globe glides into resting Hero slot & content reveals
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('handoff')
        emitIntroPhase('handoff')
      }, 4150)
    )

    // Fully interactive
    timersRef.current.push(
      window.setTimeout(() => {
        finishIntro(false)
      }, 5200)
    )

    const onKey = (e) => {
      if (e.key === 'Escape') finishIntro(true)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id))
      timersRef.current = []
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [active, finishIntro])

  if (!active) return null

  return (
    <>
      {logoVisible && (
        <div
          className={`iu-opening ${stage === 'globe' || stage === 'arcs' || stage === 'handoff' ? 'iu-opening-exit' : ''}`}
          aria-hidden="true"
        >
          {/* Ambient soft center light bloom */}
          <div className={`iu-opening-bloom ${stage === 'wordmark' ? 'is-wordmark' : ''}`} />

          {/* BEAT 1: Two individuals meet, ripple, and spark a connected network */}
          <div className={`iu-interact-stage ${stage !== 'interact' ? 'is-leaving' : ''}`}>
            <svg viewBox="0 0 410 314" className="iu-interact-svg" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Connecting network lines */}
              <g className="iu-net-lines">
                {CONSTELLATION_LINKS.map((d, i) => (
                  <path
                    key={d}
                    d={d}
                    pathLength="1"
                    style={{ animationDelay: `${500 + i * 35}ms` }}
                  />
                ))}
              </g>

              {/* Expanding pulse rings radiating from the meeting point */}
              <circle cx="205" cy="158" r="18" className="iu-meet-ring iu-meet-ring-1" />
              <circle cx="205" cy="158" r="18" className="iu-meet-ring iu-meet-ring-2" />
              <circle cx="205" cy="158" r="18" className="iu-meet-ring iu-meet-ring-3" />

              {/* Outer community nodes lighting up */}
              {OUTER_NODES.map((n, i) => (
                <g key={i} className="iu-outer-node" style={{ animationDelay: `${n.d}ms` }}>
                  <circle cx={n.x} cy={n.y} r="10" className="iu-node-halo" />
                  <circle cx={n.x} cy={n.y} r="4.5" className="iu-node-core" />
                </g>
              ))}

              {/* Incoming trails for the first two voices */}
              <path pathLength="1" d="M24 205 Q115 110 198 158" className="iu-approach-line iu-approach-left" />
              <path pathLength="1" d="M386 112 Q295 205 212 158" className="iu-approach-line iu-approach-right" />

              {/* Two primary people nodes gliding toward center to connect */}
              <g className="iu-voice iu-voice-a">
                <circle cx="205" cy="158" r="13" className="iu-voice-halo" />
                <circle cx="205" cy="158" r="6" className="iu-voice-dot" />
              </g>
              <g className="iu-voice iu-voice-b">
                <circle cx="205" cy="158" r="13" className="iu-voice-halo" />
                <circle cx="205" cy="158" r="6" className="iu-voice-dot-alt" />
              </g>

              {/* Unified central spark at the exact moment of connection */}
              <circle cx="205" cy="158" r="7.5" className="iu-union-spark" />
            </svg>

            <p className="iu-interact-caption">Where voices connect</p>
          </div>

          {/* BEAT 2: InteractUp stroke-reveal lettering */}
          <div className={`iu-wordmark-stage ${stage === 'wordmark' ? 'is-active' : ''}`}>
            <svg viewBox="0 0 426 100" className="iu-wordmark-svg" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path pathLength="1" className="iu-energy-line" d="M12 52 H414" />
              <g className="iu-word" strokeWidth="9">
                <path pathLength="1" d="M16 18V74 M35 34V74 M35 51C35 29 66 26 66 50V74" />
                <path pathLength="1" d="M81 32H105 M90 21V63Q90 77 105 73" />
                <path pathLength="1" d="M138 57H117C114 26 151 26 150 55H138 M117 57Q121 84 148 70" />
                <path pathLength="1" d="M165 34V74 M165 51Q167 34 182 34" />
                <path pathLength="1" d="M193 38C223 22 232 62 213 73C184 84 178 35 205 34 M223 34V74" />
                <path pathLength="1" d="M269 39C229 13 223 94 269 70 M280 34H302 M289 21V63Q289 77 302 73" />
                <path className="iu-word-accent" pathLength="1" d="M312 18V53C312 83 352 83 352 53V18" />
                <path className="iu-word-accent" pathLength="1" d="M366 34V92 M366 54C366 27 401 27 401 54S366 81 366 54" />
              </g>
              <circle cx="416" cy="70" r="5" className="iu-word-dot" />
            </svg>
          </div>
        </div>
      )}

      {/* Subtle status + Skip intro control */}
      <div className={`iu-intro-controls ${stage === 'handoff' ? 'iu-controls-exit' : ''}`}>
        {(stage === 'globe' || stage === 'arcs') && (
          <span className="iu-intro-status">
            {stage === 'globe'
              ? 'Connecting campuses worldwide'
              : 'Delhi · Mumbai · Bengaluru · London · New York · Tokyo · Nairobi · São Paulo'}
          </span>
        )}
        <button
          type="button"
          className="iu-skip-btn"
          onClick={() => finishIntro(true)}
        >
          Skip intro
        </button>
      </div>
    </>
  )
}
