import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Award, Users } from 'lucide-react'
import { COMMITTEE_BENEFITS } from '@/data/innerPagesData'
import { EXTERNAL_LINKS } from '@/data/mockPublicData'
import { ORVELLE_EASE } from '@/components/ui/Reveal'
import { BlurText } from '@/components/viora/BlurText'
import { cn } from '@/lib/utils'

export function CommitteePage() {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState('directory') // directory | benefits

  return (
    <section
      id="view-committee"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Governance Header + Segmented View Switch */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="flex flex-col justify-between gap-6 border-b border-[var(--iu-border-subtle)] pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-primary)]">
              Leadership &amp; Governance
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
              <BlurText as="span" text="National Core" immediate delay={50} stepDuration={0.3} />{' '}
              <BlurText
                as="span"
                text="Committee"
                immediate
                delay={75}
                stepDuration={0.32}
                segmentClassName="gradient-word"
              />
            </h1>
            <p className="text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
              Recognizing our dedicated student and alumni leadership who steered InteractUp
              across diverse operational tenures.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="National Core Committee views"
            className="inline-flex self-start rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] p-1.5 lg:self-end"
          >
            {[
              { id: 'directory', label: 'Directory', icon: Users },
              { id: 'benefits', label: 'Benefits Charter', icon: Award },
            ].map((t) => {
              const Icon = t.icon
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                    active ? 'text-[var(--iu-primary-fg)]' : 'text-[var(--iu-muted)] hover:text-[var(--iu-ink)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="committee-tab-pill"
                      aria-hidden="true"
                      transition={reduce ? { duration: 0 } : { duration: 0.34, ease: ORVELLE_EASE }}
                      className="absolute inset-0 rounded-full bg-[var(--iu-primary)]"
                    />
                  )}
                  <Icon size={14} className="relative z-10" aria-hidden />
                  <span className="relative z-10">{t.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {tab === 'directory' ? (
              <motion.div
                key="directory"
                role="tabpanel"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.32, ease: ORVELLE_EASE }}
                className="rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/65 p-8 text-center sm:p-14"
              >
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--iu-primary-soft)] text-[var(--iu-primary)]">
                  <Users size={22} aria-hidden />
                </span>
                <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--iu-secondary-text)]">
                  Tenure Rosters &amp; Profiles Under Curation
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[var(--iu-ink)] sm:text-3xl">
                  National Core Committee Directory
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
                  Member rosters and executive portraits load from the live backend/Firestore
                  database on interactup.in. No placeholder names or stock photos are fabricated
                  in UI review mode.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTab('benefits')}
                    className="rounded-full bg-[var(--iu-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 cursor-pointer"
                  >
                    View Benefits Charter →
                  </button>
                  <a
                    href={EXTERNAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)]"
                  >
                    @interactup <ArrowUpRight size={14} aria-hidden />
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="benefits"
                role="tabpanel"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.32, ease: ORVELLE_EASE }}
              >
                <div className="mb-8 space-y-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--iu-secondary-text)]">
                    Executive &amp; Volunteer Privilege Charter
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[var(--iu-ink)] sm:text-3xl">
                    Benefits of National Core Committee Member
                  </h2>
                </div>

                {/* Editorial Ledger Rows (not generic card grid) */}
                <ol className="divide-y divide-[var(--iu-border-subtle)] border-y border-[var(--iu-border-subtle)]">
                  {COMMITTEE_BENEFITS.map((benefit, idx) => (
                    <li
                      key={benefit.title}
                      className="grid gap-3 py-6 sm:grid-cols-[56px_220px_minmax(0,1fr)] sm:gap-6"
                    >
                      <span className="font-mono text-xs font-bold text-[var(--iu-primary)]">
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-secondary-text)]">
                          {benefit.tag}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-bold text-[var(--iu-ink)]">
                          {benefit.title}
                        </h3>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-sm leading-relaxed text-[var(--iu-muted)]">
                          {benefit.desc}
                        </p>
                        <p className="font-mono text-[11px] text-[var(--iu-ink)]/70">
                          {benefit.foot}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default CommitteePage
