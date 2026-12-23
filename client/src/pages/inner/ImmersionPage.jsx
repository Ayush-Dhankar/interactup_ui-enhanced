import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Building2, Calendar, Compass, MapPin } from 'lucide-react'
import { IMMERSION_PILLARS, IMMERSION_STAGES } from '@/data/innerPagesData'
import { EXTERNAL_LINKS } from '@/data/mockPublicData'
import { ORVELLE_EASE, Reveal } from '@/components/ui/Reveal'
import { BlurText } from '@/components/viora/BlurText'

export function ImmersionPage() {
  const reduce = useReducedMotion()

  return (
    <section
      id="view-immersion"
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Prospectus Header */}
        <motion.div
          id="immersion-overview"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="scroll-mt-24 grid gap-8 border-b border-[var(--iu-border-subtle)] pb-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end"
        >
          <div className="space-y-3 sm:space-y-4">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-secondary-text)]">
              <MapPin size={13} aria-hidden />
              University Immersion Program · New Delhi Edition
            </p>
            <h1 className="font-display text-3xl font-extrabold sm:leading-[1.04] tracking-tight text-[var(--iu-ink)] sm:text-5xl">
              <BlurText
                as="span"
                text="Where academic theory meets"
                immediate
                delay={45}
                stepDuration={0.3}
              />{' '}
              <BlurText
                as="span"
                text="real-world"
                immediate
                delay={65}
                stepDuration={0.32}
                segmentClassName="gradient-word"
              />{' '}
              <BlurText
                as="span"
                text="execution."
                immediate
                delay={80}
                stepDuration={0.32}
                segmentClassName="gradient-word"
              />
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--iu-muted)]">
              Institutional experiential learning combining pedagogy, live market sprints,
              applied mind games, and cultural immersion for college cohorts.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href="https://interactup.in/immersion.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--iu-primary)] px-6 py-3 text-sm font-semibold text-[var(--iu-primary-fg)] transition-opacity hover:opacity-95"
            >
              <span>Open Full Prospectus</span>
              <ArrowUpRight size={15} aria-hidden />
            </a>
            <a
              href={EXTERNAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-6 py-3 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)]"
            >
              <span>Campus Inquiry</span>
            </a>
          </div>
        </motion.div>

        {/* Horizontal Hairline Strip — Deans, IQAC & Placement Cells */}
        <div id="immersion-pillars" className="scroll-mt-24">
          <Reveal className="border-b border-[var(--iu-border-subtle)] py-12">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--iu-primary)]">
            <Building2 size={14} aria-hidden />
            Designed for Deans, IQAC &amp; Placement Cells
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {IMMERSION_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="space-y-2 border-l border-[var(--iu-border-subtle)] pl-5"
              >
                <span className="font-mono text-[11px] font-semibold text-[var(--iu-secondary-text)]">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-lg font-bold text-[var(--iu-ink)]">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--iu-muted)]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
        </div>

        {/* Vertical Program Stage Timeline */}
        <div id="immersion-stages" className="scroll-mt-24">
          <Reveal className="py-14">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--iu-secondary-text)]">
                <Calendar size={13} aria-hidden />
                Flexible &amp; Extendable Programme Structure
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--iu-ink)]">
                High-Accountability Stages
              </h2>
            </div>
          </div>

          <ol className="relative space-y-0 border-l border-[var(--iu-border)] pl-7 sm:pl-10">
            {IMMERSION_STAGES.map((stage) => (
              <li
                key={stage.step}
                className="group relative flex flex-col justify-between gap-2 border-b border-[var(--iu-border-subtle)] py-5 last:border-b-0 sm:flex-row sm:items-center"
              >
                <span
                  aria-hidden
                  className="absolute -left-[34px] top-6 h-3 w-3 rounded-full border-2 border-[var(--iu-primary)] bg-[var(--iu-bg)] transition-colors group-hover:bg-[var(--iu-primary)] sm:-left-[46px]"
                />
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-bold text-[var(--iu-primary)]">
                    {stage.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--iu-ink)] sm:text-xl">
                    {stage.title}
                  </h3>
                </div>
                <span className="self-start rounded-full bg-[var(--iu-surface)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--iu-muted)] sm:self-center">
                  {stage.tag}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
        </div>

        {/* Honest Budget Estimator Reference Banner (zero invented pricing) */}
        <div id="immersion-estimator" className="scroll-mt-24">
          <Reveal>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/70 p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-primary)]">
                <Compass size={13} aria-hidden />
                Cohort Budget Estimator
              </p>
              <h3 className="font-display text-xl font-bold text-[var(--iu-ink)]">
                Use the live institutional estimator on immersion.html
              </h3>
              <p className="max-w-xl text-sm text-[var(--iu-muted)]">
                Exact cohort pricing formulas were not duplicated here to avoid inaccurate
                estimates. Launch the standalone New Delhi edition page for the official calculator.
              </p>
            </div>
            <a
              href="https://interactup.in/immersion.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] sm:self-center"
            >
              <span>Open Estimator</span>
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  )
}

export default ImmersionPage
