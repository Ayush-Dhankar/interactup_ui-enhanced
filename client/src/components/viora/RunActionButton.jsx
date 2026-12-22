import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Mic, Radio, FileText, Gauge, X, BadgeCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

function AnimatedText({ text, className, reduce, delayStep = 0.014 }) {
  if (reduce) return <span className={className}>{text}</span>
  const chars = text.split('')
  return (
    <span className={className} style={{ display: 'inline-flex' }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={text} style={{ display: 'inline-flex', willChange: 'transform' }}>
          {chars.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 10, opacity: 0, scale: 0.5, filter: 'blur(2px)' }}
              animate={{ y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ y: -10, opacity: 0, scale: 0.5, filter: 'blur(2px)' }}
              transition={{ type: 'spring', stiffness: 240, damping: 16, mass: 1.2, delay: i * delayStep }}
              style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : undefined }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export const DEFAULT_BOOTH_STEPS = [
  { id: 'mic', label: 'Requesting microphone', icon: Mic },
  { id: 'record', label: 'Recording 30 seconds', icon: Radio },
  { id: 'transcribe', label: 'Transcribing', icon: FileText },
  { id: 'score', label: 'Scoring fluency', icon: Gauge },
]

export function RunActionButton({
  status: statusProp,
  currentStep: currentStepProp = 0,
  steps = DEFAULT_BOOTH_STEPS,
  idleLabel = 'Take the 30-Second Challenge',
  doneLabel = 'Scorecard ready',
  onStart,
  onCancel,
  onReset,
  className,
}) {
  const reduce = useReducedMotion()
  const controlled = statusProp !== undefined
  const [internalStatus, setInternalStatus] = useState('idle')
  const [internalStep, setInternalStep] = useState(0)
  const status = controlled ? statusProp : internalStatus
  const stepIndex = Math.min(controlled ? currentStepProp : internalStep, steps.length - 1)

  const [maxW, setMaxW] = useState(400)
  useEffect(() => {
    const update = () => setMaxW(Math.max(200, Math.min(400, window.innerWidth - 40)))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const spring = reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 22, mass: 0.8 }
  const blur = (on) => (reduce ? {} : { filter: on ? 'blur(4px)' : 'blur(0px)' })
  const widths = { idle: Math.min(312, maxW), running: maxW, done: 224 }

  const start = () => {
    if (!controlled) {
      setInternalStatus('running')
      setInternalStep(0)
    }
    onStart?.()
  }
  const cancel = () => {
    if (!controlled) {
      setInternalStatus('idle')
      setInternalStep(0)
    }
    onCancel?.()
  }
  const reset = () => {
    if (!controlled) {
      setInternalStatus('idle')
      setInternalStep(0)
    }
    onReset?.()
  }

  return (
    <div className={cn('flex items-center justify-center', className)}>
      <motion.div
        initial={{ width: widths.idle }}
        animate={{ width: widths[status] }}
        transition={spring}
        className={cn(
          'relative flex h-14 sm:h-16 items-center justify-between overflow-hidden rounded-full',
          status === 'running' && 'bg-night-2 border border-paper/15'
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {status === 'idle' && (
            <motion.button
              key="idle"
              type="button"
              onClick={start}
              initial={{ opacity: 0, scale: 0.8, ...blur(true) }}
              animate={{ opacity: 1, scale: 1, ...blur(false) }}
              exit={{ opacity: 0, scale: 0.8, ...blur(true) }}
              transition={spring}
              className="flex h-full flex-1 items-center justify-center gap-2 rounded-full bg-violet px-5 py-3 whitespace-nowrap text-white transition-[filter] hover:brightness-110 cursor-pointer"
            >
              <Mic size={19} aria-hidden className="shrink-0" />
              <AnimatedText
                text={idleLabel}
                className="text-xs sm:text-sm md:text-base font-semibold"
                reduce={reduce}
              />
            </motion.button>
          )}

          {status === 'running' && (
            <motion.div
              key="running"
              initial={{ opacity: 0, scale: 0.8, ...blur(true) }}
              animate={{ opacity: 1, scale: 1, ...blur(false) }}
              exit={{ opacity: 0, scale: 0.8, ...blur(true) }}
              transition={spring}
              className="flex flex-1 items-center justify-between gap-3 px-4"
            >
              <div className="flex min-w-0 items-center gap-2">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={stepIndex}
                    initial={{ opacity: 0, scale: 0, ...blur(true) }}
                    animate={{ opacity: 1, scale: 1, ...blur(false) }}
                    exit={{ opacity: 0, scale: 0, ...blur(true) }}
                    transition={spring}
                  >
                    {React.createElement(steps[stepIndex].icon, {
                      size: 20,
                      className: 'text-teal shrink-0',
                    })}
                  </motion.div>
                </AnimatePresence>
                <span aria-live="polite" className="min-w-0">
                  <AnimatedText
                    text={steps[stepIndex].label}
                    className="text-xs sm:text-sm md:text-base font-semibold text-paper"
                    reduce={reduce}
                  />
                </span>
              </div>
              <motion.button
                type="button"
                onClick={cancel}
                aria-label="Cancel challenge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ ...spring, delay: reduce ? 0 : 0.15 }}
                className="ml-1 shrink-0 rounded-full bg-paper/15 p-1.5 text-paper transition-colors hover:bg-paper/25 cursor-pointer"
              >
                <X size={16} aria-hidden />
              </motion.button>
            </motion.div>
          )}

          {status === 'done' && (
            <motion.button
              key="done"
              type="button"
              onClick={reset}
              initial={{ opacity: 0, scale: 0.8, ...blur(true) }}
              animate={{ opacity: 1, scale: 1, ...blur(false) }}
              exit={{ opacity: 0, scale: 0.8, ...blur(true) }}
              transition={spring}
              className="flex h-full flex-1 items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-night whitespace-nowrap transition-[filter] hover:brightness-105 cursor-pointer"
            >
              <BadgeCheck size={20} aria-hidden className="shrink-0" />
              <AnimatedText text={doneLabel} className="text-sm sm:text-base font-bold" reduce={reduce} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default RunActionButton
