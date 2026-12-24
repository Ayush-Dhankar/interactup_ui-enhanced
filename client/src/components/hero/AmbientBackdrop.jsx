import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Context-matched blurred background photography for every InteractUp screen
const VIEW_BACKDROPS = {
  home: '/assets/editorial/hero-stage.jpg',
  immersion: '/assets/editorial/campus-community.jpg',
  booth: '/assets/editorial/hero-stage.jpg',
  gallery: '/assets/editorial/workshop-leadership.jpg',
  matchmaker: '/assets/editorial/global-circles.jpg',
  streak: '/assets/editorial/pathway-students.jpg',
  announcements: '/assets/editorial/pathway-professionals.jpg',
  committee: '/assets/editorial/workshop-leadership.jpg',
  startup: '/assets/editorial/pathway-builders.jpg',
  nutrients: '/assets/editorial/global-circles.jpg',
}

// Crisp twinkling white light specks (inspired by Screenshot 2 dark studio space)
const SPARKS = [
  { x: '8%', y: '14%', s: 2, d: 0 },
  { x: '22%', y: '34%', s: 1.5, d: 1.1 },
  { x: '37%', y: '12%', s: 2.2, d: 2.4 },
  { x: '48%', y: '28%', s: 1.4, d: 0.7 },
  { x: '61%', y: '18%', s: 2, d: 1.9 },
  { x: '76%', y: '10%', s: 1.6, d: 3.1 },
  { x: '88%', y: '24%', s: 2.4, d: 0.4 },
  { x: '14%', y: '62%', s: 1.8, d: 2.8 },
  { x: '29%', y: '78%', s: 1.5, d: 1.4 },
  { x: '44%', y: '68%', s: 2.2, d: 3.5 },
  { x: '68%', y: '72%', s: 1.5, d: 0.9 },
  { x: '82%', y: '64%', s: 2, d: 2.1 },
  { x: '93%', y: '82%', s: 1.6, d: 1.6 },
  { x: '54%', y: '88%', s: 1.8, d: 2.9 },
]

/**
 * Full-bleed atmospheric backdrop across ALL InteractUp screens:
 * - Softly blurred, screen-matched InteractUp photography
 * - Smooth animated volumetric white/silk light streaks (Screenshot 2 aesthetic)
 * - Subtle matte rim-lit dark floating spheres (quiet background depth)
 * - Delicate twinkling white micro-particles in Dark Mode
 */
export function AmbientBackdrop({ theme = 'light', activeView = 'home' }) {
  const wrapRef = useRef(null)
  const reduce = useReducedMotion()
  const isDark = theme === 'dark'
  const src = VIEW_BACKDROPS[activeView] || VIEW_BACKDROPS.home

  useEffect(() => {
    const el = wrapRef.current
    if (!el || reduce) return undefined

    const st = ScrollTrigger.create({
      start: 0,
      end: () => Math.max(700, window.innerHeight * 1.2),
      scrub: 0.45,
      onUpdate: (self) => {
        const p = self.progress
        el.style.setProperty('--iu-bg-blur', `${(18 + p * 10).toFixed(1)}px`)
        el.style.setProperty('--iu-bg-parallax', `${(-p * 32).toFixed(1)}px`)
      },
    })

    return () => st.kill()
  }, [reduce])

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        '--iu-bg-blur': '18px',
        '--iu-bg-parallax': '0px',
      }}
    >
      {/* Layer 1: Screen-matched blurred InteractUp photograph (subtle & never distracting) */}
      <AnimatePresence mode="wait">
        <motion.img
          key={src}
          src={src}
          alt=""
          loading="eager"
          decoding="async"
          initial={reduce ? { opacity: isDark ? 0.22 : 0.16 } : { opacity: 0 }}
          animate={{ opacity: isDark ? 0.22 : 0.16 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="iu-ambient-photo absolute inset-0 h-full w-full object-cover object-center"
          style={{
            filter: 'blur(var(--iu-bg-blur)) grayscale(0.25)',
            willChange: 'transform, opacity',
          }}
        />
      </AnimatePresence>

      {/* Layer 2: Deep matte obsidian (Dark) or clean pearl-white (Light) veil */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(9, 9, 11, 0.62) 0%, rgba(5, 5, 6, 0.88) 65%, rgba(5, 5, 6, 0.96) 100%)'
            : 'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(246, 248, 253, 0.68) 0%, rgba(235, 240, 249, 0.86) 66%, rgba(226, 234, 248, 0.95) 100%)',
        }}
      />

      {/* Layer 3: Animated sculptural diagonal silk light beams (Screenshot 2 inspired) */}
      <div className="iu-silk-beams absolute inset-0 overflow-hidden">
        <div className="iu-silk-beam iu-silk-beam-1" />
        <div className="iu-silk-beam iu-silk-beam-2" />
      </div>

      {/* Layer 4: Subtle matte 3D-shaded floating spheres (quiet background depth like Screenshot 2) */}
      <div className="iu-depth-sphere iu-depth-sphere-1" />
      <div className="iu-depth-sphere iu-depth-sphere-2" />
      <div className="iu-depth-sphere iu-depth-sphere-3" />

      {/* Layer 5: Delicate twinkling white light specks */}
      <div className="absolute inset-0 overflow-hidden">
        {SPARKS.map((sp, i) => (
          <span
            key={i}
            className="iu-spark"
            style={{
              left: sp.x,
              top: sp.y,
              width: sp.s,
              height: sp.s,
              animationDelay: `${sp.d}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default AmbientBackdrop
