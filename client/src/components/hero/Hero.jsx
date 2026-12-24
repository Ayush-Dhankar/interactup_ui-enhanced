import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { CAMPUS_HUBS } from '@/data/campusHubs'
import { HeroAtmosphere } from './HeroAtmosphere'
import { HeroGlobeFallback } from './HeroGlobeFallback'
import { WebGLBoundary } from './WebGLBoundary'
import { BlurText } from '@/components/viora/BlurText'
import { getIntroPhase, shouldPlayIntro, subscribeIntroPhase } from '@/lib/introController'

gsap.registerPlugin(ScrollTrigger)

const HeroGlobe = lazy(() => import('./HeroGlobe'))

const MARQUEE_ITEMS = [
  'Speak Booth',
  'Fluency Batches',
  'Mystery Audits',
  'Connect Circles',
  'Startup Launchpad',
  'Campus Chapters',
  'University Immersion',
]

const MARQUEE_HUBS = [
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Kolkata',
  'London',
  'Dubai',
  'Singapore',
  'New York',
  'Tokyo',
]

export function Hero({ theme, onNavigateView, onScrollToSection }) {
  const sectionRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const scrollProgressRef = useRef(0)
  const introArcRef = useRef(1)
  const introPinRef = useRef(1)
  const introRotRef = useRef(0)
  const introActiveRef = useRef(shouldPlayIntro())
  const spotRef = useRef(null)
  const watermarkRef = useRef(null)
  const copyRef = useRef(null)
  const headlineWrapRef = useRef(null)
  const globeStageRef = useRef(null)
  const cardBoothRef = useRef(null)
  const cardGlobalRef = useRef(null)
  const cardProjectsRef = useRef(null)
  const cardStageRef = useRef(null)

  const [hoveredHubId, setHoveredHubId] = useState(null)
  const [headlineGlowOn, setHeadlineGlowOn] = useState(false)
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)
  const [webglFailed, setWebglFailed] = useState(false)

  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [webglReady, setWebglReady] = useState(false)
  const wantsGlobe = isDesktop && !prefersReducedMotion && !webglFailed
  const use3D = wantsGlobe && webglReady

  // Three.js requires WebGL 2. Check before mounting the lazy component.
  useEffect(() => {
    if (!wantsGlobe || webglReady) return
    try {
      const gl = document.createElement('canvas').getContext('webgl2')
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
      setWebglReady(Boolean(gl))
    } catch {
      setWebglFailed(true)
    }
  }, [wantsGlobe, webglReady])

  const activeHub = hoveredHubId
    ? CAMPUS_HUBS.find((h) => h.id === hoveredHubId)
    : null

  // Pause R3F frameloop when offscreen or tab hidden
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    )
    io.observe(el)
    const onVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  // Pointer spotlight + magnetic 3D floating card tilt
  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const el = sectionRef.current
    if (!el) return undefined

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width
      const ny = (e.clientY - r.top) / r.height
      const px = (nx - 0.5) * 2
      const py = (ny - 0.5) * 2
      pointerRef.current.x = px
      pointerRef.current.y = py

      if (spotRef.current) {
        spotRef.current.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`)
        spotRef.current.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`)
      }
      if (isDesktop) {
        if (cardBoothRef.current) {
          cardBoothRef.current.style.transform = `translate3d(${px * -16}px, ${py * -12}px, 40px) rotateY(${px * 8}deg) rotateX(${-py * 6}deg)`
        }
        if (cardGlobalRef.current) {
          cardGlobalRef.current.style.transform = `translate3d(${px * 18}px, ${py * -14}px, 55px) rotateY(${px * 9}deg) rotateX(${-py * 7}deg)`
        }
        if (cardProjectsRef.current) {
          cardProjectsRef.current.style.transform = `translate3d(${px * 14}px, ${py * 16}px, 45px) rotateY(${px * 7}deg) rotateX(${-py * 6}deg)`
        }
      }
    }

    const onLeave = () => {
      pointerRef.current.x = 0
      pointerRef.current.y = 0
      if (cardBoothRef.current) cardBoothRef.current.style.transform = ''
      if (cardGlobalRef.current) cardGlobalRef.current.style.transform = ''
      if (cardProjectsRef.current) cardProjectsRef.current.style.transform = ''
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [isDesktop, prefersReducedMotion])

  // Seamless 4.5s cinematic globe-to-hero intro choreography (single globe, zero duplicates)
  useEffect(() => {
    if (!introActiveRef.current) {
      delete document.body.dataset.introStage
      return undefined
    }

    const stage = globeStageRef.current
    const copy = copyRef.current
    const cards = [
      cardBoothRef.current,
      cardGlobalRef.current,
      cardProjectsRef.current,
      cardStageRef.current,
    ].filter(Boolean)

    // Initialize globe dead-center fullscreen using GPU transform only
    const computeCenterDelta = () => {
      if (!stage) return { dx: 0, dy: 0, s: 1 }
      const rect = stage.getBoundingClientRect()
      const dx = window.innerWidth / 2 - (rect.left + rect.width / 2)
      const dy = window.innerHeight / 2 - (rect.top + rect.height / 2)
      const desktop = window.innerWidth >= 1024
      const s = desktop
        ? Math.min(1.42, (window.innerHeight * 0.78) / Math.max(rect.height, 1))
        : 1.06
      return { dx, dy, s }
    }

    introArcRef.current = 0
    introPinRef.current = 0
    introRotRef.current = -1.25

    const { dx, dy, s } = computeCenterDelta()
    if (stage) {
      gsap.set(stage, {
        x: dx,
        y: dy,
        scale: s * 0.48,
        rotation: -12,
        opacity: 0,
        transformOrigin: 'center center',
      })
      stage.style.zIndex = '45'
    }
    if (copy) gsap.set(copy, { opacity: 0, y: 20 })
    cards.forEach((c) => gsap.set(c, { opacity: 0, y: 18 }))

    const activeTweens = []
    const track = (tw) => {
      if (tw) activeTweens.push(tw)
      return tw
    }

    const settleAll = () => {
      activeTweens.forEach((tw) => tw.kill())
      activeTweens.length = 0
      introArcRef.current = 1
      introPinRef.current = 1
      introRotRef.current = 0
      introActiveRef.current = false
      delete document.body.dataset.introStage
      if (stage) {
        gsap.set(stage, { clearProps: 'transform,opacity,zIndex' })
      }
      if (copy) gsap.set(copy, { clearProps: 'transform,opacity' })
      cards.forEach((c) => gsap.set(c, { clearProps: 'transform,opacity' }))
    }

    const applyPhase = (phase) => {
      document.body.dataset.introStage = phase

      if (phase === 'globe') {
        const target = computeCenterDelta()
        if (stage) {
          track(
            gsap.to(stage, {
              x: target.dx,
              y: target.dy,
              scale: target.s,
              rotation: 0,
              opacity: 1,
              duration: 0.92,
              ease: 'back.out(1.22)',
            })
          )
        }
        track(
          gsap.to(introRotRef, {
            current: -0.32,
            duration: 1.0,
            ease: 'power2.out',
          })
        )
      } else if (phase === 'arcs') {
        track(gsap.to(introPinRef, { current: 1, duration: 1.0, ease: 'power2.out' }))
        track(gsap.to(introArcRef, { current: 1, duration: 1.35, ease: 'power2.inOut' }))
        track(gsap.to(introRotRef, { current: 0, duration: 1.45, ease: 'power3.inOut' }))
      } else if (phase === 'handoff') {
        if (stage) {
          track(
            gsap.to(stage, {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              duration: 0.98,
              ease: 'power4.inOut',
              onComplete: () => {
                if (stage) stage.style.zIndex = ''
              },
            })
          )
        }
        if (copy) {
          track(
            gsap.to(copy, {
              opacity: 1,
              y: 0,
              duration: 0.82,
              delay: 0.22,
              ease: 'power3.out',
            })
          )
        }
        cards.forEach((c, idx) => {
          track(
            gsap.to(c, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              delay: 0.36 + idx * 0.09,
              ease: 'power3.out',
            })
          )
        })
      } else if (phase === 'done' || phase === 'skip') {
        settleAll()
      }
    }

    const unsub = subscribeIntroPhase(applyPhase)
    // Catch up immediately if a phase fired while Hero was mounting.
    const current = getIntroPhase()
    if (current !== 'idle') applyPhase(current)

    return () => {
      unsub()
      settleAll()
    }
  }, [])

  // GSAP staggered entrance + ScrollTrigger network expansion scrub
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion && !introActiveRef.current) {
        gsap.fromTo(
          '[data-hero-reveal]',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform,opacity',
          }
        )
      }

      // Continuous Porsche/Can-style scroll choreography: Earth banks, glides down & left,
      // scales up dynamically into the Manifesto transition, then softens out cleanly.
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=105%',
        scrub: 0.5,
        onUpdate: (self) => {
          const p = self.progress
          scrollProgressRef.current = p
          if (prefersReducedMotion || introActiveRef.current) return
          if (watermarkRef.current) {
            watermarkRef.current.style.transform = `translateX(${-p * 18}%)`
          }
          if (copyRef.current) {
            copyRef.current.style.transform = `translateY(${-p * 42}px)`
          }
          if (globeStageRef.current) {
            if (isDesktop) {
              const tx = -p * 26
              const ty = p * 46
              const sc = 1 + Math.sin(Math.min(1, p * 1.15) * Math.PI) * 0.14 - Math.max(0, p - 0.65) * 0.25
              const op = p < 0.55 ? 1 : Math.max(0.18, 1 - (p - 0.55) * 1.85)
              globeStageRef.current.style.transform = `translate3d(${tx}%, ${ty}%, 0) scale(${sc.toFixed(3)})`
              globeStageRef.current.style.opacity = op.toFixed(3)
              globeStageRef.current.style.pointerEvents = p > 0.32 ? 'none' : ''
            } else {
              globeStageRef.current.style.transform = `translate3d(0, ${p * 18}px, 0) scale(${(1 - p * 0.12).toFixed(3)})`
              globeStageRef.current.style.opacity = String(Math.max(0.45, 1 - p * 0.55).toFixed(3))
              globeStageRef.current.style.pointerEvents = p > 0.35 ? 'none' : ''
            }
          }
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [isDesktop, prefersReducedMotion])

  const handleHeadlineMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return
    const el = headlineWrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--hx', `${(e.clientX - rect.left).toFixed(1)}px`)
    el.style.setProperty('--hy', `${(e.clientY - rect.top).toFixed(1)}px`)
    if (!headlineGlowOn) setHeadlineGlowOn(true)
  }

  const handleHeadlineLeave = () => {
    setHeadlineGlowOn(false)
  }

  const handleSelectHub = (hub) => {
    if (hub.targetView) {
      onNavigateView(hub.targetView)
    } else if (hub.targetSection) {
      onScrollToSection(hub.targetSection)
    }
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip pt-20"
    >
      {/* Clipped background layers so Earth itself can glide cleanly into Manifesto on scroll */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Layer 0: Real-time WebGL GLSL silk caustic fluid atmosphere */}
        <HeroAtmosphere theme={theme} pointerRef={pointerRef} />

        {/* Layer 1: Cursor spotlight */}
        <div
          ref={spotRef}
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(480px circle at var(--mx, 62%) var(--my, 42%), var(--iu-spot), transparent 65%)',
          }}
        />

        {/* Layer 2: Perspective architectural horizon grid */}
        <div className="horizon-grid absolute inset-x-0 bottom-0 h-[42%] opacity-50" />

        {/* Layer 3: Monumental outlined background watermark (parallax on scroll) */}
        <div
          ref={watermarkRef}
          className="watermark absolute inset-x-0 top-[24%] whitespace-nowrap text-center font-display font-extrabold leading-none"
          style={{ fontSize: 'clamp(6rem, 19vw, 18rem)' }}
        >
          CONNECT
        </div>
      </div>

      {/* Main Spatial Hero Stage */}
      <div className="spatial-stage relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:py-10">
        {/* Left Poster Headline Stack */}
        <div ref={copyRef} className="space-y-6 lg:col-span-6">
          <div
            data-hero-reveal
            className="glass-panel inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--iu-secondary)] opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--iu-secondary)]" />
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-primary)]">
              6,000+ Voices · 45+ Campuses
            </span>
          </div>

          <div
            ref={headlineWrapRef}
            onPointerMove={handleHeadlineMove}
            onPointerLeave={handleHeadlineLeave}
            className="relative inline-block"
          >
            <h1
              id="hero-heading"
              className="font-display text-[3rem] font-extrabold leading-[0.95] tracking-[-0.046em] text-[var(--iu-ink)] sm:text-[4.25rem] xl:text-[5rem]"
            >
              <BlurText
                as="span"
                text="Speak"
                immediate
                delay={50}
                stepDuration={0.32}
                direction="bottom"
              />{' '}
              <BlurText
                as="span"
                text="loud."
                immediate
                delay={90}
                stepDuration={0.34}
                direction="bottom"
                segmentClassName="gradient-word"
              />
              <br />
              <BlurText
                as="span"
                text="Start before"
                immediate
                delay={60}
                stepDuration={0.32}
                direction="bottom"
              />
              <br />
              <BlurText
                as="span"
                text="you feel ready."
                immediate
                delay={55}
                stepDuration={0.32}
                direction="bottom"
              />
            </h1>

            {/* Subtle pointer-following blue/cyan sheen clipped to letters (desktop + no reduced motion) */}
            <div
              aria-hidden="true"
              className="headline-light-layer font-display text-[3rem] font-extrabold leading-[0.95] tracking-[-0.046em] sm:text-[4.25rem] xl:text-[5rem]"
              style={{ opacity: headlineGlowOn ? 1 : 0 }}
            >
              Speak <span className="italic pr-[0.08em]">loud.</span>
              <br />
              Start before
              <br />
              you feel ready.
            </div>
          </div>

          <p
            data-hero-reveal
            className="max-w-lg text-base leading-relaxed text-[var(--iu-muted)] sm:text-lg"
          >
            A free global stage where students, builders, and leaders conquer stage fear, ship
            live industry projects, and connect across countries.
          </p>

          <div data-hero-reveal className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigateView('matchmaker')}
              className="glass-btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold cursor-pointer sm:text-base"
            >
              <span>Find Your Circle</span>
              <ArrowRight size={16} aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('booth')}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-[var(--iu-ink)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer sm:text-base"
            >
              <span>Try 30s Speaker Booth</span>
            </button>
          </div>

          {/* Crisp restrained metric strip + community photo avatar cluster */}
          <div data-hero-reveal className="flex flex-wrap items-center gap-6 pt-2 text-xs">
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-[var(--iu-ink)]">
                45+
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                Indian Campuses
              </p>
            </div>
            <div className="h-8 w-px bg-[var(--iu-border-subtle)]" aria-hidden />
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-[var(--iu-ink)]">
                13
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                Active Initiatives
              </p>
            </div>
            <div className="h-8 w-px bg-[var(--iu-border-subtle)]" aria-hidden />
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-[var(--iu-ink)]">
                100%
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                Free Peer Circles
              </p>
            </div>
            <div className="hidden items-center gap-2.5 sm:flex">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {[
                  '/assets/editorial/pathway-students.jpg',
                  '/assets/editorial/global-circles.jpg',
                  '/assets/editorial/workshop-leadership.jpg',
                ].map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    loading="eager"
                    decoding="async"
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-[var(--iu-bg)]"
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--iu-muted)]">
                Live cohorts
              </span>
            </div>
          </div>
        </div>

        {/* Right 3D Volumetric Community Globe + Magnetic Frosted Story Cards */}
        <div
          id="hologram-text-overlay"
          ref={globeStageRef}
          className="relative flex min-h-[380px] items-center justify-center sm:min-h-[460px] lg:col-span-6 lg:min-h-[min(49vw,660px)]"
        >
          <div className="relative h-[380px] w-full max-w-[580px] sm:h-[460px] lg:h-[min(49vw,660px)] lg:max-w-none lg:w-[112%] lg:shrink-0">
            {use3D ? (
              <WebGLBoundary fallback={<HeroGlobeFallback theme={theme} />}>
                <Suspense fallback={<HeroGlobeFallback theme={theme} />}>
                  <HeroGlobe
                    theme={theme}
                    activeHubId={hoveredHubId}
                    onHoverHub={setHoveredHubId}
                    onSelectHub={handleSelectHub}
                    scrollProgressRef={scrollProgressRef}
                    pointerRef={pointerRef}
                    introArcRef={introArcRef}
                    introPinRef={introPinRef}
                    introRotRef={introRotRef}
                    isVisible={inView && tabVisible}
                    onContextLost={() => setWebglFailed(true)}
                  />
                </Suspense>
              </WebGLBoundary>
            ) : (
              <HeroGlobeFallback theme={theme} />
            )}
          </div>

          {/* Floating Magnetic Card 1: Speak Booth live equalizer */}
          <button
            ref={cardBoothRef}
            type="button"
            onClick={() => onNavigateView('booth')}
            className="float-card glass-panel absolute left-0 top-4 hidden w-[196px] rounded-2xl p-3.5 text-left cursor-pointer sm:block lg:-left-2 lg:top-8"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
              <span>Speak Booth</span>
              <span className="font-bold text-[var(--iu-secondary-text)]">● Live</span>
            </div>
            <div className="mt-2.5 flex h-9 items-end gap-[3px]" aria-hidden>
              {[55, 95, 70, 100, 60, 85, 45, 75].map((h, i) => (
                <span
                  key={i}
                  className="eq-bar w-1.5 flex-1 rounded-full"
                  style={{
                    height: `${h}%`,
                    backgroundColor:
                      i % 3 === 0
                        ? 'var(--iu-primary)'
                        : i % 3 === 1
                          ? 'var(--iu-secondary)'
                          : 'var(--iu-indigo)',
                    animationDelay: `${i * 0.12}s`,
                  }}
                />
              ))}
            </div>
            <p className="mt-2 text-[11px] font-bold text-[var(--iu-ink)]">
              30s Fluency Diagnostic
            </p>
          </button>

          {/* Floating Magnetic Card 2: Global Network */}
          <button
            ref={cardGlobalRef}
            type="button"
            onClick={() => onScrollToSection('#home-initiatives-section')}
            className="float-card glass-panel absolute right-0 top-2 hidden w-[196px] rounded-2xl px-4 py-3 text-left cursor-pointer sm:block lg:top-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
              Global Network
            </p>
            <p className="mt-1 text-sm font-extrabold text-[var(--iu-ink)]">
              Delhi ↔ London ↔ NY
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-[var(--iu-primary)]">
              Monthly global meets
            </p>
          </button>

          {/* Floating Magnetic Card 3: Live Projects */}
          <button
            ref={cardProjectsRef}
            type="button"
            onClick={() => onScrollToSection('#home-live-projects-section')}
            className="float-card glass-panel absolute bottom-3 right-0 hidden w-[212px] rounded-2xl px-4 py-3 text-left cursor-pointer sm:block lg:bottom-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                Live Projects
              </span>
              <span className="rounded-full bg-[var(--iu-primary-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--iu-primary)]">
                6 tracks
              </span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-[var(--iu-ink)]">
              Mystery Audits · Research
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--iu-border-subtle)]">
              <div
                className="h-full w-4/5 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, var(--iu-primary), var(--iu-secondary))',
                }}
              />
            </div>
          </button>

          {/* Floating Magnetic Card 4: Authentic Weekly Live Stage Photo */}
          <button
            ref={cardStageRef}
            type="button"
            onClick={() => onNavigateView('booth')}
            className="group glass-panel absolute bottom-2 left-0 hidden w-[204px] overflow-hidden rounded-2xl p-1.5 text-left transition-transform duration-300 hover:-translate-y-1 cursor-pointer sm:block lg:-left-2 lg:bottom-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900">
              <img
                src="/assets/editorial/hero-stage.jpg"
                alt="Student speaker on stage at an InteractUp weekly live session"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
              />
              <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Live Stage
              </span>
              <span className="absolute bottom-1.5 left-2 right-2 truncate text-[11px] font-bold text-white">
                Weekly Speaking Rooms
              </span>
            </div>
          </button>

          {/* Hover caption pill for 3D globe pins */}
          {activeHub && (
            <button
              type="button"
              onClick={() => handleSelectHub(activeHub)}
              className="glass-panel absolute bottom-2 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] cursor-pointer lg:bottom-4"
            >
              <span
                aria-hidden
                className="h-2 w-2 rounded-full bg-[var(--iu-secondary)]"
              />
              <span>{activeHub.label}</span>
              <ArrowRight size={13} className="text-[var(--iu-primary)]" aria-hidden />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Dual-Direction Kinetic Marquee + Feathered Transition Bridge */}
      <div
        className="marquee-shell relative z-10 overflow-hidden border-t border-[var(--iu-border-subtle)] py-3"
        style={{ background: 'var(--iu-glass)', backdropFilter: 'blur(12px)' }}
      >
        <div className="marquee-left items-center gap-9 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--iu-muted)]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-9">
              <span>{item}</span>
              <span
                aria-hidden
                style={{
                  color:
                    idx % 3 === 0
                      ? 'var(--iu-secondary)'
                      : idx % 3 === 1
                        ? 'var(--iu-primary)'
                        : 'var(--iu-indigo)',
                }}
              >
                ✦
              </span>
            </span>
          ))}
        </div>
        <div className="marquee-right mt-2 items-center gap-9 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--iu-muted)]/70">
          {[...MARQUEE_HUBS, ...MARQUEE_HUBS].map((city, idx) => (
            <span key={`${city}-${idx}`} className="inline-flex items-center gap-9">
              <span>{city}</span>
              <span aria-hidden className="text-[var(--iu-primary)]/50">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Subtle feathered vertical gradient removing abrupt edge into Manifesto */}
      <div aria-hidden className="section-bridge-to-deep pointer-events-none h-10 w-full -mt-10 relative z-20 opacity-70" />
    </section>
  )
}

export default Hero
