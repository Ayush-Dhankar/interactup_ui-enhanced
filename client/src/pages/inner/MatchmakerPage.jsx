import { useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { MATCHMAKER_STEPS } from '@/data/innerPagesData'
import { EXTERNAL_LINKS, HOME_INITIATIVES } from '@/data/mockPublicData'
import { ORVELLE_EASE } from '@/components/ui/Reveal'
import './circle-matches.css'
import { cn } from '@/lib/utils'

function CircleNetwork() {
  const nodes = [[28, 218], [152, 104], [208, 326], [74, 491], [272, 624], [111, 741]]
  return (
    <svg aria-hidden="true" className="circle-network" viewBox="0 0 1400 840" preserveAspectRatio="none">
      {['', 'translate(1400 840) rotate(180)'].map(transform => (
        <g key={transform} transform={transform}>
          <g fill="none" stroke="currentColor">
            <path opacity=".28" d="M-20 8 Q121 26 152 104 L208 326 28 218 152 104 420 140 M-10 350 L74 491 111 741 272 624 208 326 430 260 M28 218 L74 491 272 624 440 809" />
            <path opacity=".3" d="M-20 750 Q0 108 570 68 M-30 140 Q260 245 272 624 T540 862" />
            <path className="circle-signal" d="M-40 260 L28 218 152 104 208 326 74 491 272 624 111 741 -20 830" />
          </g>
          {nodes.map(([x, y]) => (
            <g key={x} fill="currentColor">
              <circle cx={x} cy={y} r="12" opacity=".12" />
              <circle cx={x} cy={y} r="4" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

function getRecommendations(answers) {
  const picks = new Set()

  if (answers.priority === 'speaking') {
    picks.add('Fluency & Weekend Sessions')
    picks.add('Theatre Group')
    picks.add('Core Student Community')
  } else if (answers.priority === 'branding') {
    picks.add('LinkedIn Personal Branding')
    picks.add('InteractUp Professionals')
    picks.add('InspireTalk (Leadership)')
  } else if (answers.priority === 'wellness') {
    picks.add('Connect Circle')
    picks.add('InteractUp Social')
    picks.add('Core Student Community')
  } else if (answers.priority === 'casework') {
    picks.add('Live Projects')
    picks.add('Mind Nutrients')
    picks.add('Blueprint Syndicate')
  } else if (answers.priority === 'startup') {
    picks.add('Start-Up Group')
    picks.add('Blueprint Syndicate')
    picks.add('InspireTalk (Leadership)')
  }

  if (answers.profile === 'pro') picks.add('InteractUp Professionals')
  if (answers.profile === 'founder') picks.add('Start-Up Group')
  if (answers.profile === 'creative') picks.add('Theatre Group')
  if (answers.commitment === 'weekly') picks.add('Mind Nutrients')
  if (answers.commitment === 'casual') picks.add('InteractUp International')

  return HOME_INITIATIVES.filter((item) => picks.has(item.title)).slice(0, 4)
}

export function MatchmakerPage({ onNavigateView }) {
  const reduce = useReducedMotion()
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState({ profile: '', priority: '', commitment: '' })
  const [showResults, setShowResults] = useState(false)

  const currentStep = MATCHMAKER_STEPS[stepIndex]
  const recommendations = useMemo(() => getRecommendations(answers), [answers])
  const progressPct = showResults ? 100 : ((stepIndex + 1) / MATCHMAKER_STEPS.length) * 100

  // Keep the outgoing panel from accepting a second answer during its exit.
  const transitioning = useRef(false)
  const panelReady = useCallback(panel => {
    if (!panel || !transitioning.current) return
    transitioning.current = false
    const heading = panel.querySelector('h2')
    heading.focus({ preventScroll: true })
    if (heading.getBoundingClientRect().top < 72) heading.scrollIntoView({ block: 'center' })
  }, [])

  const selectOption = (optionId) => {
    if (transitioning.current) return
    transitioning.current = true
    const key = currentStep.id
    const nextAnswers = { ...answers, [key]: optionId }
    setAnswers(nextAnswers)

    if (stepIndex < MATCHMAKER_STEPS.length - 1) {
      setTimeout(() => setStepIndex((i) => i + 1), reduce ? 0 : 140)
    } else {
      setTimeout(() => setShowResults(true), reduce ? 0 : 160)
    }
  }

  const restart = () => {
    if (transitioning.current) return
    transitioning.current = true
    setAnswers({ profile: '', priority: '', commitment: '' })
    setStepIndex(0)
    setShowResults(false)
  }

  return (
    <section
      id="view-matchmaker"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <CircleNetwork />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        {/* Centered Editorial Wizard Header */}
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-primary)]">
            3-Step Guided Quiz
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
            Find Your <span className="gradient-word">Perfect Circle</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--iu-muted)] sm:text-base">
            Answer 3 brief questions to determine which InteractUp initiatives suit your
            immediate goals.
          </p>
        </div>

        {/* Thin Linear Step Progress */}
        <div className="mt-10 space-y-2.5">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--iu-muted)]">
            {MATCHMAKER_STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={cn(
                  'transition-colors',
                  (idx <= stepIndex || showResults) && 'font-semibold text-[var(--iu-primary)]'
                )}
              >
                {s.stepLabel}
              </span>
            ))}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--iu-surface-2)]">
            <motion.div
              id="quiz-progress"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={reduce ? { duration: 0 } : { duration: 0.45, ease: ORVELLE_EASE }}
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, var(--iu-primary), var(--iu-secondary))',
              }}
            />
          </div>
        </div>

        {/* Focused Single-Column Step Panel */}
        <div id="quiz-container" className="mt-8">
          <AnimatePresence mode="wait">
            {!showResults ? (
              <motion.div
                ref={panelReady}
                key={currentStep.id}
                id={`quiz-step-${stepIndex + 1}`}
                initial={reduce ? false : { opacity: 0, x: 14, rotateY: -3 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -10, rotateY: 2, transition: { duration: .14 } }}
                transition={{ duration: reduce ? 0 : 0.25, ease: ORVELLE_EASE }}
                className="rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/65 p-6 shadow-[var(--iu-card-shadow)] sm:p-9"
              >
                <h2 tabIndex={-1} className="font-display text-xl font-bold text-[var(--iu-ink)] sm:text-2xl">
                  {currentStep.question}
                </h2>

                <div className="mt-6 space-y-2.5">
                  {currentStep.options.map((opt) => {
                    const selected = answers[currentStep.id] === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectOption(opt.id)}
                        className={cn(
                          'flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all cursor-pointer sm:text-[15px]',
                          selected
                            ? 'border-[var(--iu-primary)] bg-[var(--iu-primary-soft)] text-[var(--iu-ink)]'
                            : 'border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] text-[var(--iu-ink)]/85 hover:border-[var(--iu-primary)]'
                        )}
                      >
                        <span>{opt.label}</span>
                        {selected ? <CheckCircle2 size={19} aria-hidden /> : <ArrowRight
                          size={16}
                          aria-hidden
                          className="shrink-0"
                        />}
                      </button>
                    )
                  })}
                </div>

                {stepIndex > 0 && (
                  <div className="mt-6 border-t border-[var(--iu-border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (transitioning.current) return
                        transitioning.current = true
                        setStepIndex((i) => i - 1)
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--iu-muted)] transition-colors hover:text-[var(--iu-ink)] cursor-pointer"
                    >
                      <ArrowLeft size={14} aria-hidden />
                      Previous step
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                ref={panelReady}
                key="results"
                id="quiz-step-results"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: ORVELLE_EASE }}
                className="space-y-6 rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/65 p-6 shadow-[var(--iu-card-shadow)] sm:p-9"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--iu-border-subtle)] pb-5">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-secondary-text)]">
                      <CheckCircle2 size={14} aria-hidden />
                      Match Complete
                    </p>
                    <h2 tabIndex={-1} className="mt-1.5 font-display text-2xl font-bold text-[var(--iu-ink)]">
                      Your Curated Initiatives Match
                    </h2>
                  </div>
                  <button
                    id="btn-quiz-restart"
                    type="button"
                    onClick={restart}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-4 py-2 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
                  >
                    <RotateCcw size={13} aria-hidden />
                    Restart Quiz
                  </button>
                </div>

                <ul id="quiz-recommendations-list" className="divide-y divide-[var(--iu-border-subtle)]">
                  {recommendations.map((item, idx) => (
                    <li key={item.title} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                      <span className="mt-0.5 font-mono text-xs font-bold text-[var(--iu-primary)]">
                        0{idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-bold text-[var(--iu-ink)]">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--iu-muted)]">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--iu-border-subtle)] pt-5">
                  <a
                    href={EXTERNAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95"
                  >
                    <span>Join Official WhatsApp</span>
                    <ArrowUpRight size={15} aria-hidden />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigateView('booth')}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
                  >
                    <span>Try Speaker Booth</span>
                  </button>
                </div>

                <p className="text-xs text-[var(--iu-muted)]">
                  Note: Live peer presence counts from the original widget depend on runtime
                  backend data and are intentionally omitted here until verified.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default MatchmakerPage
