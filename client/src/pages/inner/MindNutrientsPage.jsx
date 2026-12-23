import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Brain, Lock } from 'lucide-react'
import { NUTRIENTS_STEPS } from '@/data/innerPagesData'
import { EXTERNAL_LINKS } from '@/data/mockPublicData'
import { ORVELLE_EASE, Reveal } from '@/components/ui/Reveal'
import { BlurText } from '@/components/viora/BlurText'

export function MindNutrientsPage() {
  const reduce = useReducedMotion()

  return (
    <section
      id="view-nutrients"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Intellectual Hub Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-indigo)]">
            <Brain size={14} aria-hidden />
            Peer Intellectual Hub
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
            <BlurText as="span" text="Mind" immediate delay={55} stepDuration={0.3} />{' '}
            <BlurText
              as="span"
              text="Nutrients"
              immediate
              delay={80}
              stepDuration={0.32}
              segmentClassName="gradient-word"
            />
          </h1>
          <p className="mt-3 sm:mt-4 text-base leading-relaxed text-[var(--iu-muted)] sm:text-lg">
            Weekly peer-learning batches where members across every discipline take turns teaching
            practical modern frameworks — from AI workflows and policy to healthcare systems and
            valuation.
          </p>
        </motion.div>

        {/* Horizontal 4-Step Cohort Flow */}
        <Reveal className="mt-14 border-y border-[var(--iu-border-subtle)] py-12">
          <p className="mb-8 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--iu-primary)]">
            How Mind Nutrients Operates
          </p>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {NUTRIENTS_STEPS.map((step) => (
              <li key={step.num} className="relative space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--iu-indigo-soft)] font-mono text-xs font-bold text-[var(--iu-indigo)]">
                    {step.num}
                  </span>
                  <span aria-hidden className="hidden h-px flex-1 bg-[var(--iu-border-subtle)] lg:block" />
                </div>
                <h2 className="font-display text-lg font-bold text-[var(--iu-ink)]">
                  {step.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--iu-muted)]">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Invite-Only Allocation Band */}
        <Reveal className="mt-12">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/70 p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl space-y-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-secondary-text)]">
                <Lock size={12} aria-hidden />
                Strictly Invite-Only
              </p>
              <h3 className="font-display text-2xl font-bold text-[var(--iu-ink)]">
                Apply to Invite-Only Circle
              </h3>
              <p className="text-sm leading-relaxed text-[var(--iu-muted)]">
                To preserve high-quality sharing, batches are strictly invite-only. Apply to the
                weekend active showcase to secure your invitation badge.
              </p>
            </div>
            <a
              href={EXTERNAL_LINKS.formSecondary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[var(--iu-primary)] px-6 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95 sm:self-center"
            >
              <span>Apply for Invite Allocation</span>
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default MindNutrientsPage
