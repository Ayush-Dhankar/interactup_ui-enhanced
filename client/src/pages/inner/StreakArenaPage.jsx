import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check, Copy, Flame, PauseCircle, RotateCcw, ShieldCheck, Trophy } from 'lucide-react'
import { STREAK_ACCOMPLISHMENTS } from '@/data/innerPagesData'
import { ORVELLE_EASE } from '@/components/ui/Reveal'

import './streak-arena.css'

function getSimLabel(streak) {
  if (streak === 0) return 'Newcomer'
  if (streak < 3) return 'Active Streak (Tier 1)'
  if (streak < 6) return 'Active Streak (Tier 2)'
  if (streak < 10) return 'Active Streak (Tier 3)'
  return 'High Consistency Tier'
}

function ArenaDisplay({ streak, reduce }) {
  // Map the existing level labels to the four lit sectors above Newcomer.
  const level = getSimLabel(streak)
  const sector = [0, 1, 3, 6, 10].findIndex(n => getSimLabel(n) === level)
  const lastCount = useRef(streak)
  const animateChange = node => {
    if (!node || lastCount.current === streak) return
    lastCount.current = streak
    if (!reduce) {
      node.animate?.([
        { transform: 'scale(1)' },
        { transform: 'translateY(-3px) scale(1.09)', offset: .36 },
        { transform: 'scale(1)' },
      ], { duration: 410, easing: 'ease-out' })
    }
  }

  return (
    <div className="arena-display" aria-live="polite" aria-atomic="true">
      <svg className="arena-bowl" aria-hidden="true" viewBox="0 0 560 280" fill="none">
        <g stroke="currentColor">
          {[0, 1, 2, 3].map(i => (
            <ellipse key={i} cx="280" cy={126 + i * 22} rx={344 - i * 41} ry={115 - i * 15}
              opacity={.18 + i * .06} strokeDasharray={i % 2 ? '2 6' : undefined} />
          ))}
          <path opacity=".38" d="M-5 90 Q85 -10 211 204 M565 90 Q475 -10 349 204 M0 188 Q105 58 188 108 M560 188 Q455 58 372 108" />
          <ellipse cx="280" cy="215" rx="150" ry="33" opacity=".28" />
          <ellipse cx="280" cy="211" rx="121" ry="25" strokeWidth="6" opacity=".17" />
          <ellipse cx="280" cy="206" rx="121" ry="25" fill="var(--iu-surface)" fillOpacity=".48" />
        </g>
        {[[61,56],[152,120],[72,119],[499,56],[408,120],[488,119]].map(([x,y]) => (
          <g key={x} fill="currentColor">
            <circle cx={x} cy={y} r="10" opacity=".15" />
            <circle cx={x} cy={y} r="3.5" />
          </g>
        ))}
      </svg>
      <div className="arena-medallion">
        <svg aria-hidden="true" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="81" stroke="var(--iu-secondary)" strokeWidth="4" opacity=".58" strokeDasharray="1 5.36" />
          {[0, 1, 2, 3].map(i => (
            <circle key={i} cx="100" cy="100" r="93" strokeWidth="6" strokeLinecap="round"
              pathLength="100" strokeDasharray="23 77" transform={`rotate(${i * 90 - 86} 100 100)`}
              stroke={i < sector ? 'var(--iu-primary)' : 'var(--iu-border)'} />
          ))}
        </svg>
        <span className="arena-caption">Win Streak</span>
        <strong ref={animateChange} id="streak-count">{streak}</strong>
      </div>
      <div className="arena-level">
        <span className="arena-caption">Current Level</span>
        <strong>{level}</strong>
      </div>
    </div>
  )
}

export function StreakArenaPage() {
  const reduce = useReducedMotion()
  const [streak, setStreak] = useState(0)
  const [feed, setFeed] = useState([
    {
      id: 0,
      type: 'info',
      text: 'Welcome to the InteractUp Streak Simulator! Win or lose matches to view the paused-progress system in action.',
    },
  ])
  const [milestone, setMilestone] = useState(STREAK_ACCOMPLISHMENTS[0])
  const [winInput, setWinInput] = useState('')
  const [generatedPost, setGeneratedPost] = useState('')
  const [copied, setCopied] = useState(false)

  const handleWin = () => {
    const next = streak + 1
    setStreak(next)
    setFeed((prev) => [
      {
        id: Date.now(),
        type: 'win',
        text: `Win Streak advanced to ${next} — ${getSimLabel(next)}.`,
      },
      ...prev.slice(0, 7),
    ])
  }

  const handleLose = () => {
    setFeed((prev) => [
      {
        id: Date.now(),
        type: 'loss',
        text: `Streak paused at ${streak}. Your progress is NOT reset — your next victory resumes right here.`,
      },
      ...prev.slice(0, 7),
    ])
  }

  const handleReset = () => {
    setStreak(0)
    setFeed([
      {
        id: Date.now(),
        type: 'info',
        text: 'Simulator reset to Newcomer (Streak 0).',
      },
    ])
  }

  const handleGenerate = (e) => {
    e.preventDefault()
    const detail = winInput.trim() || 'Showed up, practiced out loud, and pushed past hesitation.'
    setGeneratedPost(
      `${milestone} at InteractUp.\n\nThis week's win: ${detail}\n\nWhat keeps me coming back is the paused-streak model — missing a round pauses your climb instead of erasing progress. Consistency beats perfection.\n\n#InteractUp #PublicSpeaking #Leadership #StudentBuilders`
    )
    setCopied(false)
  }

  const handleCopy = async () => {
    if (!generatedPost) return
    try {
      await navigator.clipboard.writeText(generatedPost)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="view-streak"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + 3 Verified Rule Strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="border-b border-[var(--iu-border-subtle)] pb-8"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-primary)]">
            Streak Rewards Ladder
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
            Certificate <span className="gradient-word">Streak System</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
            Consistent winning requires discipline. Win soft-skill competitions, fluency debates,
            and active showcases to move up the ladder and claim verified achievement certificates.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/70 p-4">
              <PauseCircle size={18} className="mt-0.5 shrink-0 text-[var(--iu-secondary-text)]" aria-hidden />
              <div>
                <p className="text-sm font-bold text-[var(--iu-ink)]">Pauses on Loss</p>
                <p className="text-xs text-[var(--iu-muted)]">Losing does NOT reset your rank.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/70 p-4">
              <Flame size={18} className="mt-0.5 shrink-0 text-[var(--iu-primary)]" aria-hidden />
              <div>
                <p className="text-sm font-bold text-[var(--iu-ink)]">Resume Journey</p>
                <p className="text-xs text-[var(--iu-muted)]">Your next win picks up right where you paused.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/70 p-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[var(--iu-indigo)]" aria-hidden />
              <div>
                <p className="text-sm font-bold text-[var(--iu-ink)]">LinkedIn Verification</p>
                <p className="text-xs text-[var(--iu-muted)]">Database verification ID for resumes.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two-Pane Layout: Simulator | LinkedIn Formatter */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Left: Streak Simulator */}
          <div
            id="streak-simulator-widget"
            className="flex flex-col justify-between rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/65 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-[var(--iu-ink)]">
                  Streak Simulator
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                  Interactive Preview
                </span>
              </div>

              <ArenaDisplay streak={streak} reduce={reduce} />

              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <button
                  id="btn-streak-win"
                  type="button"
                  onClick={handleWin}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--iu-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
                >
                  <Trophy size={15} aria-hidden />
                  Win Match
                </button>
                <button
                  id="btn-streak-lose"
                  type="button"
                  onClick={handleLose}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-secondary)] cursor-pointer"
                >
                  <PauseCircle size={15} aria-hidden />
                  Lose Match
                </button>
                <button
                  id="btn-streak-reset"
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] px-4 py-2.5 text-sm font-medium text-[var(--iu-muted)] transition-colors hover:text-[var(--iu-ink)] cursor-pointer"
                >
                  <RotateCcw size={14} aria-hidden />
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--iu-border-subtle)] pt-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-muted)]">
                Simulation Feed
              </p>
              <ul className="mt-3 max-h-[190px] space-y-2 overflow-y-auto pr-1 text-xs">
                {feed.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] px-3.5 py-2.5 text-[var(--iu-ink)]/85"
                  >
                    <strong className="mr-1.5 font-mono uppercase text-[var(--iu-primary)]">
                      {entry.type}:
                    </strong>
                    {entry.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: LinkedIn Portfolio Builder */}
          <div
            id="post-formatter"
            className="flex flex-col rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] p-6 shadow-[var(--iu-card-shadow)] sm:p-8"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-secondary-text)]">
              Personal Branding Tool
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--iu-ink)]">
              Viral LinkedIn Portfolio Builder
            </h2>

            <form onSubmit={handleGenerate} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="formatter-milestone"
                  className="block text-xs font-semibold text-[var(--iu-ink)]"
                >
                  Select Your Accomplishment
                </label>
                <select
                  id="formatter-milestone"
                  value={milestone}
                  onChange={(e) => setMilestone(e.target.value)}
                  className="w-full rounded-xl border border-[var(--iu-border)] bg-[var(--iu-surface)] px-3.5 py-2.5 text-sm text-[var(--iu-ink)] focus:border-[var(--iu-primary)] focus:outline-none"
                >
                  {STREAK_ACCOMPLISHMENTS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="formatter-win-input"
                  className="block text-xs font-semibold text-[var(--iu-ink)]"
                >
                  Describe Your Win in 1 Sentence
                </label>
                <input
                  id="formatter-win-input"
                  type="text"
                  value={winInput}
                  onChange={(e) => setWinInput(e.target.value)}
                  placeholder="Delivered my first impromptu pitch without pausing..."
                  className="w-full rounded-xl border border-[var(--iu-border)] bg-[var(--iu-surface)] px-3.5 py-2.5 text-sm text-[var(--iu-ink)] placeholder:text-[var(--iu-muted)]/70 focus:border-[var(--iu-primary)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[var(--iu-primary)] px-5 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
              >
                Generate Copywriter Post
              </button>
            </form>

            {/* Preview Card */}
            <div className="mt-6 flex-1 rounded-2xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/75 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--iu-primary)] text-xs font-bold text-[var(--iu-primary-fg)]">
                    IB
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-[var(--iu-ink)]">
                      InteractUp Student Builder
                    </p>
                    <p className="text-[11px] text-[var(--iu-muted)]">
                      Upskilling in Soft Skills &amp; Impromptu Debating
                    </p>
                  </div>
                </div>

                {generatedPost && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] cursor-pointer"
                  >
                    {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
                    {copied ? 'Copied!' : 'Copy Post'}
                  </button>
                )}
              </div>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[var(--iu-ink)]/90">
                {generatedPost ||
                  'Click "Generate Copywriter Post" to format your custom personal branding post...'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StreakArenaPage
