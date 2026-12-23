import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  Building2,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Handshake,
  Megaphone,
  MessageCircle,
  Mic,
  PackageCheck,
  Rocket,
  SearchCheck,
  X,
} from 'lucide-react'
import { Hero } from '@/components/hero/Hero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { BlurText } from '@/components/viora/BlurText'
import { SwipeDeck } from '@/components/viora/SwipeDeck'
import { FEATURED_EXPERIENCES } from '@/data/featuredExperiences'
import { useSavedExperiences } from '@/hooks/useSavedExperiences'
import { cn } from '@/lib/utils'

const PATHWAY_ICONS = { GraduationCap, Briefcase, Rocket }
const PATHWAY_IMAGES = {
  students: {
    src: '/assets/editorial/pathway-students.jpg',
    alt: 'College students debating and collaborating in a sunlit campus amphitheater circle',
  },
  professionals: {
    src: '/assets/editorial/pathway-professionals.jpg',
    alt: 'Young working professionals discussing career insights around a modern lounge table',
  },
  builders: {
    src: '/assets/editorial/pathway-builders.jpg',
    alt: 'Student founder pitching an early-stage startup prototype to peers in an innovation studio',
  },
}

const COMMUNITY_STORY_CARDS = [
  {
    src: '/assets/editorial/global-circles.jpg',
    alt: 'International students connecting around laptops during a global student meetup',
    tag: 'Global Circles',
    title: 'Connect across borders & time zones',
    target: 'matchmaker',
  },
  {
    src: '/assets/editorial/workshop-leadership.jpg',
    alt: 'Student leader facilitating an interactive campus leadership workshop',
    tag: 'Workshops',
    title: 'Lead live seminars & debates',
    target: 'immersion',
  },
  {
    src: '/assets/editorial/campus-community.jpg',
    alt: 'Diverse university students smiling and walking together across a modern campus quad',
    tag: '45+ Campuses',
    title: 'Real friendships beyond screens',
    target: 'home-campus-collab-section',
  },
]
const TRACK_ICONS = {
  SearchCheck,
  Building2,
  PackageCheck,
  BarChart3,
  Megaphone,
  Handshake,
}
const QUICK_ICONS = [Mic, Building2, Briefcase]

const BADGE_STYLE = {
  marigold: 'bg-[var(--iu-primary-soft)] text-[var(--iu-primary)]',
  teal: 'bg-[var(--iu-secondary-soft)] text-[var(--iu-secondary-text)]',
  violet: 'bg-[var(--iu-indigo-soft)] text-[var(--iu-indigo)]',
  coral: 'bg-[var(--iu-primary-soft)] text-[var(--iu-primary)]',
}

const INITIATIVE_FILTERS = ['All', 'Speak', 'Build', 'Connect', 'Lead']

export function HomeLounge({ data, theme, onNavigateView, onScrollToSection }) {
  const [selectedTrackId, setSelectedTrackId] = useState(data.liveProjects[0]?.id)
  const [initiativeFilter, setInitiativeFilter] = useState('All')
  const [openFaq, setOpenFaq] = useState(0)
  const [activeExperience, setActiveExperience] = useState(FEATURED_EXPERIENCES[0])
  const [deckFeedback, setDeckFeedback] = useState(null)
  const deckRef = useRef(null)
  const feedbackTimerRef = useRef(null)
  const { savedIds, saveId, removeId } = useSavedExperiences()
  const reduce = useReducedMotion()

  useEffect(() => () => {
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current)
  }, [])

  const flashDeckFeedback = (tone, message) => {
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current)
    setDeckFeedback({ tone, message })
    feedbackTimerRef.current = window.setTimeout(() => {
      setDeckFeedback(null)
      feedbackTimerRef.current = null
    }, 2200)
  }

  const handleSaveExperience = (item) => {
    saveId(item.id)
    flashDeckFeedback('save', `Saved "${item.name}"`)
  }

  const handleSkipExperience = (item) => {
    flashDeckFeedback('skip', `Skipped to next · ${item.badge}`)
  }

  const savedExperiences = FEATURED_EXPERIENCES.filter((item) => savedIds.includes(item.id))

  const selectedTrack =
    data.liveProjects.find((t) => t.id === selectedTrackId) ?? data.liveProjects[0]

  const filteredInitiatives =
    initiativeFilter === 'All'
      ? data.initiatives
      : data.initiatives.filter((item) => item.group === initiativeFilter)

  const SelectedTrackIcon = TRACK_ICONS[selectedTrack?.icon] || SearchCheck

  const handleQuickEntry = (target) => {
    if (target.startsWith('home-')) {
      onScrollToSection(`#${target}`)
    } else {
      onNavigateView(target)
    }
  }

  const handleCardPointer = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--cx', `${(e.clientX - rect.left).toFixed(0)}px`)
    e.currentTarget.style.setProperty('--cy', `${(e.clientY - rect.top).toFixed(0)}px`)
  }

  return (
    <div id="view-home" className="relative w-full">
      {/* 1. Spacious Centered Hero + 3D Connected Campus Globe */}
      <Hero
        theme={theme}
        onNavigateView={onNavigateView}
        onScrollToSection={onScrollToSection}
      />

      {/* 2. Manifesto Band — SVG Arc Stroke-Draw Reveal + Full Quote */}
      <section
        id="home-manifesto"
        className="scroll-mt-16 relative overflow-x-clip border-b border-[var(--iu-border-subtle)] bg-[var(--iu-bg-deep)] py-16 sm:py-24"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 44"
          className="pointer-events-none mx-auto mb-8 w-full max-w-5xl px-6 opacity-65"
          fill="none"
        >
          <motion.path
            d="M 40 38 Q 600 -18 1160 38"
            stroke="var(--iu-primary)"
            strokeWidth="1.25"
            initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduce ? 0 : 1.15, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.circle
            cx="600"
            cy="10"
            r="3.5"
            fill="var(--iu-secondary)"
            initial={reduce ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 0.55 }}
          />
        </svg>

        <Reveal className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--iu-primary)]">
            Don&apos;t Just Watch.{' '}
            <BlurText
              as="span"
              text="Jump In!"
              animateBy="letters"
              direction="bottom"
              delay={35}
              stepDuration={0.28}
            />
          </p>
          <blockquote className="mx-auto mt-4 max-w-4xl font-display text-3xl font-extrabold italic leading-tight tracking-tight text-[var(--iu-ink)] sm:text-4xl lg:text-5xl">
            &ldquo;
            <BlurText
              as="span"
              text={data.hero.headlineLine1}
              animateBy="words"
              direction="bottom"
              delay={48}
              stepDuration={0.34}
            />{' '}
            <BlurText
              as="span"
              text={data.hero.headlineHighlight}
              animateBy="words"
              direction="bottom"
              delay={55}
              stepDuration={0.34}
              segmentClassName="gradient-word"
            />
            &rdquo;
          </blockquote>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
            {data.hero.subtitle}
          </p>

          {/* Secondary hero actions moved cleanly below the fold */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={data.links.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-secondary)] hover:text-[var(--iu-secondary-text)]"
            >
              <MessageCircle size={15} className="text-[var(--iu-secondary-text)]" aria-hidden />
              Join Official WhatsApp
              <ArrowUpRight size={14} aria-hidden />
            </a>
            <a
              href={data.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] hover:text-[var(--iu-primary)]"
            >
              Follow on LinkedIn
              <ExternalLink size={14} aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => onNavigateView('impact')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-indigo)] hover:text-[var(--iu-indigo)] cursor-pointer"
            >
              <Award size={14} className="text-[var(--iu-indigo)]" aria-hidden />
              Our Impact
            </button>
          </div>

          {/* Quick-entry audience chips */}
          <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {data.hero.quickEntries.map((entry, idx) => {
              const Icon = QUICK_ICONS[idx] || Mic
              return (
                <button
                  key={entry.label}
                  type="button"
                  onClick={() => handleQuickEntry(entry.target)}
                  className="campus-card flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left cursor-pointer"
                >
                  <span
                    className={cn(
                      'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                      BADGE_STYLE[entry.accent]
                    )}
                  >
                    <Icon size={16} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-[var(--iu-ink)]">
                      {entry.label}
                    </span>
                    <span className="block truncate text-xs text-[var(--iu-muted)]">
                      {entry.detail}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Editorial 3-photo community story strip */}
          <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-3">
            {COMMUNITY_STORY_CARDS.map((card, idx) => (
              <motion.button
                key={card.tag}
                type="button"
                onClick={() => handleQuickEntry(card.target)}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: reduce ? 0 : 0.6,
                  delay: reduce ? 0 : idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] text-left shadow-[var(--iu-card-shadow)] cursor-pointer"
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/82 via-slate-950/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="inline-block rounded-full bg-white/18 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    {card.tag}
                  </span>
                  <p className="mt-2 font-display text-base font-bold leading-snug text-white sm:text-lg">
                    {card.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Feathered transition bridge */}
      <div aria-hidden className="section-bridge-to-base h-10 w-full" />

      {/* 3. Our Work Promise — Development & Happiness */}
      <section
        id="home-work-promise"
        className="scroll-mt-20 border-b border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] pb-20 pt-10"
      >
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Work Promise"
              title="Development & Happiness"
              subtitle="Dedicated pathways built to accelerate career readiness, real-world execution, and authentic growth for every member."
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {data.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] px-4 py-3"
                >
                  <p className="font-display text-xl font-extrabold text-[var(--iu-ink)]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--iu-ink)]/85">
                    {stat.label}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {data.workPromise.map((pathway) => {
              const Icon = PATHWAY_ICONS[pathway.icon] || GraduationCap
              const photo = PATHWAY_IMAGES[pathway.id]
              return (
                <article
                  key={pathway.id}
                  onPointerMove={handleCardPointer}
                  className="campus-card spotlight-card group flex flex-col overflow-hidden rounded-3xl"
                >
                  {photo && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--iu-surface-2)]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
                      />
                      <span
                        className={cn(
                          'absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-[var(--iu-glass-strong)] shadow-sm backdrop-blur-md',
                          BADGE_STYLE[pathway.accent]
                        )}
                      >
                        <Icon size={18} aria-hidden />
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <h3 className="font-display text-2xl font-bold text-[var(--iu-ink)]">
                      {pathway.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-primary)]">
                      {pathway.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--iu-muted)]">
                      {pathway.description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* 4. Live Projects (#home-live-projects-section) */}
      <section
        id="home-live-projects-section"
        className="scroll-mt-20 border-b border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/55 py-20"
      >
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Live Projects & Real-World Execution · 45+ Cities"
              title="Hands-On Live Projects Beyond Textbooks"
              subtitle="Bridging academics and the real corporate world — vetted pan-India cohorts executing structured on-ground assignments across Indian cities."
            />
            <button
              type="button"
              onClick={() => onNavigateView('committee')}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] hover:text-[var(--iu-primary)] cursor-pointer sm:self-end"
            >
              <span>Meet National Committees</span>
              <ArrowRight size={14} aria-hidden />
            </button>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTrack.id}
                onPointerMove={handleCardPointer}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reduce ? 0 : 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="spotlight-card relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] p-7 shadow-[var(--iu-card-shadow)] sm:p-9"
              >
                <div>
                  {/* Field Execution Editorial Banner */}
                  <div className="relative -mx-1 -mt-1 mb-6 aspect-[16/8.2] overflow-hidden rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface-2)]">
                    <img
                      src="/assets/editorial/live-projects-field.jpg"
                      alt="College students reviewing live field audit notes on a tablet inside a modern atrium"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_26%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent"
                    />
                    <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      <SelectedTrackIcon size={12} aria-hidden />
                      {selectedTrack.status}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-bold text-[var(--iu-ink)] sm:text-4xl">
                    {selectedTrack.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[var(--iu-ink)]/85">
                    {selectedTrack.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
                    {selectedTrack.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedTrack.cities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] px-3 py-1 font-mono text-[11px] text-[var(--iu-muted)]"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-[var(--iu-border-subtle)] pt-5">
                  <button
                    type="button"
                    onClick={() => onScrollToSection('#portal')}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
                  >
                    <span>Explore Live Project Collaborations</span>
                    <ArrowRight size={15} aria-hidden />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {data.liveProjects.map((track) => {
                const Icon = TRACK_ICONS[track.icon] || SearchCheck
                const isActive = track.id === selectedTrackId
                return (
                  <button
                    key={track.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedTrackId(track.id)}
                    className={cn(
                      'relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all cursor-pointer',
                      isActive
                        ? 'border-[var(--iu-primary)] bg-[var(--iu-bg)] shadow-sm'
                        : 'border-[var(--iu-border-subtle)] bg-[var(--iu-bg)]/60 hover:border-[var(--iu-border)]'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="live-project-active-rail"
                        aria-hidden="true"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
                        }
                        className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-[var(--iu-primary)]"
                      />
                    )}
                    <span
                      className={cn(
                        'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300',
                        isActive && 'scale-105',
                        BADGE_STYLE[track.accent]
                      )}
                    >
                      <Icon size={18} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-base font-bold text-[var(--iu-ink)]">
                        {track.title}
                      </span>
                      <span className="block truncate text-xs text-[var(--iu-muted)]">
                        {track.tagline}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. Everything Under One Roof — All 13 verified initiatives */}
      <section
        id="home-initiatives-section"
        className="scroll-mt-20 border-b border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] py-20"
      >
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="13 Verified Initiatives"
              title="Everything Under One Roof"
              subtitle="Every student, builder, speaker, and professional initiative from InteractUp — filterable by growth pillar."
            />

            <div
              role="group"
              aria-label="Filter initiatives by pillar"
              className="flex flex-wrap gap-1.5 rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] p-1.5"
            >
              {INITIATIVE_FILTERS.map((filter) => {
                const isActive = initiativeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setInitiativeFilter(filter)}
                    className={cn(
                      'touch-pillar relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      isActive
                        ? 'text-[var(--iu-primary-fg)]'
                        : 'text-[var(--iu-muted)] hover:text-[var(--iu-ink)]'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="initiative-filter-pill"
                        aria-hidden="true"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
                        }
                        className="absolute inset-0 rounded-full bg-[var(--iu-primary)]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <motion.div
            layout
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredInitiatives.map((item) => (
                <motion.article
                  key={item.title}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
                  }
                  onPointerMove={handleCardPointer}
                  className="campus-card spotlight-card rounded-2xl p-6"
                >
                  <span
                    className={cn(
                      'inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]',
                      BADGE_STYLE[item.accent]
                    )}
                  >
                    {item.group}
                  </span>
                  <h4 className="mt-4 font-display text-lg font-bold text-[var(--iu-ink)]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--iu-muted)]">
                    {item.desc}
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </Reveal>
      </section>

      {/* 5.5. Featured Experiences — Interactive SwipeDeck Showcase */}
      <section
        id="home-experiences-section"
        className="scroll-mt-20 border-b border-[var(--iu-border-subtle)] bg-[var(--iu-bg-deep)]/65 py-20"
      >
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-12">
            {/* Left Copy + Controls + Saved Picks */}
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Community Moments · Swipe to Curate"
                title="Inside Real InteractUp Sessions"
                subtitle="Swipe right to save talks, debates, and city mixers to your shortlist, or swipe left to flip to the next authentic session from our archive."
              />

              {/* Live Active Card Summary + Accessible Action Controls */}
              {activeExperience && (
                <div className="rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-glass-strong)] p-5 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--iu-primary-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-primary)]">
                      {activeExperience.badge}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--iu-muted)]">
                      {savedIds.includes(activeExperience.id) ? 'Saved to shortlist' : 'Drag or use buttons'}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[var(--iu-ink)]">
                    {activeExperience.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--iu-muted)]">
                    {activeExperience.meta}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => deckRef.current?.swipeLeft()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
                    >
                      <span>Skip</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deckRef.current?.swipeRight()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--iu-primary)] px-4 py-2 text-xs font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
                    >
                      {savedIds.includes(activeExperience.id) ? (
                        <BookmarkCheck size={14} aria-hidden />
                      ) : (
                        <Bookmark size={14} aria-hidden />
                      )}
                      <span>{savedIds.includes(activeExperience.id) ? 'Saved' : 'Save Highlight'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateView(activeExperience.targetView || 'gallery')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-secondary)] hover:text-[var(--iu-secondary-text)] cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight size={13} aria-hidden />
                    </button>
                  </div>
                </div>
              )}

              {/* Saved Shortlist Strip */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-muted)]">
                    Saved Highlights ({savedExperiences.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateView('gallery')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--iu-primary)] hover:underline cursor-pointer"
                  >
                    <span>Open Full Archive</span>
                    <ArrowRight size={12} aria-hidden />
                  </button>
                </div>

                {savedExperiences.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {savedExperiences.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-primary)]/30 bg-[var(--iu-primary-soft)] px-3 py-1 text-xs font-medium text-[var(--iu-ink)]"
                      >
                        <span className="max-w-[180px] truncate">{item.name}</span>
                        <button
                          type="button"
                          onClick={() => removeId(item.id)}
                          aria-label={`Remove ${item.name} from saved highlights`}
                          className="rounded-full p-0.5 text-[var(--iu-muted)] transition-colors hover:text-[var(--iu-ink)] cursor-pointer"
                        >
                          <X size={11} aria-hidden />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[var(--iu-muted)]">
                    No highlights saved yet — swipe right on any card to build your shortlist.
                  </p>
                )}
              </div>
            </div>

            {/* Right Interactive SwipeDeck */}
            <div className="relative flex flex-col items-center">
              <SwipeDeck
                ref={deckRef}
                items={FEATURED_EXPERIENCES}
                saveLabel="Save"
                skipLabel="Next"
                imageFit="contain"
                onSave={handleSaveExperience}
                onSkip={handleSkipExperience}
                onTopChange={setActiveExperience}
                onCardClick={(item) => onNavigateView(item?.targetView || 'gallery')}
                className="min-h-[395px]"
                ariaLabel="Featured InteractUp community experiences. Drag right to save, drag left for next, or press Left and Right arrow keys."
              />

              <div className="mt-2 flex h-7 items-center justify-center" aria-live="polite">
                <AnimatePresence mode="wait">
                  {deckFeedback ? (
                    <motion.span
                      key={deckFeedback.message}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: reduce ? 0 : 0.2 }}
                      className={cn(
                        'rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]',
                        deckFeedback.tone === 'save'
                          ? 'bg-[var(--iu-primary-soft)] text-[var(--iu-primary)]'
                          : 'bg-[var(--iu-surface)] text-[var(--iu-muted)] border border-[var(--iu-border-subtle)]'
                      )}
                    >
                      {deckFeedback.message}
                    </motion.span>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--iu-muted)]/80">
                      ← Drag to flip · Tap to explore →
                    </span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Feathered transition bridge */}
      <div aria-hidden className="section-bridge-to-deep h-10 w-full opacity-55" />

      {/* 6. College & University Partnerships */}
      <section
        id="home-campus-collab-section"
        className="scroll-mt-20 border-b border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/55 pb-20 pt-10"
      >
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="College & University Partnerships"
                title="Launch an Official InteractUp College Chapter on Your Campus"
                subtitle="Partner with our National Committees to bring verified campus visibility, student-support R&D, live industry projects, curated internships, and international delegation pathways directly to students across every academic stream on your campus."
              />

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onScrollToSection('#portal')}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary)] px-5 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
                >
                  <span>Open a College Collab</span>
                  <ArrowRight size={15} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToSection('#home-live-projects-section')}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-3 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
                >
                  <span>Brand &amp; Audit Partnerships</span>
                </button>
              </div>

              {/* Overlapping Campus Community Photo Collage */}
              <div className="relative pt-4 pb-6 sm:pb-10">
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface-2)] shadow-[var(--iu-card-shadow)]">
                  <img
                    src="/assets/editorial/campus-community.jpg"
                    alt="Diverse university students walking and laughing across a modern sunlit campus quad"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-4 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    45+ Partner Campuses
                  </span>
                </div>

                <div className="group absolute -bottom-1 right-4 hidden w-[42%] max-w-[230px] overflow-hidden rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] shadow-2xl ring-4 ring-[var(--iu-bg)] transition-transform duration-500 hover:-translate-y-1 sm:block">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src="/assets/editorial/workshop-leadership.jpg"
                      alt="Student leader hosting an interactive campus workshop seminar"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 pb-1">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--iu-primary)]">
                  Benefits That You Cannot Ignore
                </h4>
                <span className="font-mono text-[11px] text-[var(--iu-muted)]">
                  6 verified · card 7/7 unverified
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {data.campusBenefits.map((benefit) => (
                  <article
                    key={benefit.index}
                    onPointerMove={handleCardPointer}
                    className="campus-card spotlight-card rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-secondary-text)]">
                        {benefit.tag}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--iu-muted)]">
                        0{benefit.index}
                      </span>
                    </div>
                    <h5 className="mt-2 font-display text-base font-bold text-[var(--iu-ink)]">
                      {benefit.title}
                    </h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--iu-muted)]">
                      {benefit.desc}
                    </p>
                    {!benefit.verified && (
                      <p className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[var(--iu-primary)]">
                        <AlertTriangle size={11} aria-hidden />
                        Partial copy — verify from source
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Feathered transition bridge */}
      <div aria-hidden className="section-bridge-to-base h-10 w-full opacity-55" />

      {/* 7. Public Speaking Guide & FAQ */}
      <section
        id="home-public-speaking-faq"
        className="scroll-mt-20 border-b border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] pb-20 pt-10"
      >
        <Reveal className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="Public Speaking Guide & FAQ"
            title="Learn & Practice Public Speaking Globally"
            subtitle="Everything you need to start conquering stage fear, building fluency, and speaking confidently on any global stage."
          />

          <div className="mt-12 space-y-3">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  onPointerMove={handleCardPointer}
                  className="spotlight-card relative overflow-hidden rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/55 transition-colors hover:border-[var(--iu-border)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--iu-surface)] cursor-pointer sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-base font-bold text-[var(--iu-ink)] sm:text-lg">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden
                      className={cn(
                        'shrink-0 text-[var(--iu-primary)] transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[var(--iu-border-subtle)] px-5 pb-5 pt-4 text-sm leading-relaxed text-[var(--iu-muted)] sm:px-6 sm:text-[0.95rem]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* Feathered transition bridge */}
      <div aria-hidden className="section-bridge-to-deep h-10 w-full opacity-55" />

      {/* 8. Centralized Application Portal (#portal) */}
      <section id="portal" className="scroll-mt-20 bg-[var(--iu-surface)]/55 pb-20 pt-10">
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div
            onPointerMove={handleCardPointer}
            className="spotlight-card relative overflow-hidden rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] p-7 shadow-[var(--iu-card-shadow)] sm:p-10"
          >
            {/* Subtle masked global community photo backdrop */}
            <img
              src="/assets/editorial/global-circles.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[58%] object-cover object-center opacity-20 md:block"
              style={{
                maskImage: 'linear-gradient(to left, black 10%, transparent 92%)',
                WebkitMaskImage: 'linear-gradient(to left, black 10%, transparent 92%)',
              }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Centralized Application Portal"
                title="Access Open Forms & Community Admins"
                subtitle="All student matches are completely free. External Google Forms and WhatsApp links below are preserved directly from interactup.in."
              />

              <div className="flex flex-wrap gap-3">
                <a
                  href={data.links.formPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary)] px-5 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95"
                >
                  <span>Application Form 1</span>
                  <ArrowUpRight size={15} aria-hidden />
                </a>
                <a
                  href={data.links.formSecondary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-3 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)]"
                >
                  <span>Application Form 2</span>
                  <ExternalLink size={14} aria-hidden />
                </a>
                <a
                  href={data.links.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-secondary)]/40 bg-[var(--iu-secondary-soft)] px-5 py-3 text-sm font-semibold text-[var(--iu-secondary-text)] transition-colors hover:border-[var(--iu-secondary)]"
                >
                  <MessageCircle size={15} aria-hidden />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-8 border-t border-[var(--iu-border-subtle)] pt-5 text-xs text-[var(--iu-muted)]">
              <strong className="text-[var(--iu-ink)]">UI Review Note:</strong> Dynamic form
              catalog inside <code className="text-[var(--iu-secondary-text)]">#forms-portal-container</code> is
              populated at runtime on the live site and marked <em>unverified</em> until
              backend/Firestore schemas are provided.
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

export default HomeLounge
