import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  AlertCircle,
  FileText,
  Gauge,
  Mic,
  Radio,
  RotateCcw,
  Shuffle,
  Volume2,
} from 'lucide-react'
import './speak-booth.css'
import { RunActionButton } from '@/components/viora/RunActionButton'
import { BOOTH_TOPICS, FILLER_WORDS } from '@/data/innerPagesData'
import { ORVELLE_EASE } from '@/components/ui/Reveal'

const DURATION_SECONDS = 30

function countFillers(text) {
  const lower = text.toLowerCase()
  let total = 0
  const hits = []
  FILLER_WORDS.forEach((word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const matches = lower.match(new RegExp(`\\b${escaped}\\b`, 'g'))
    if (matches?.length) {
      total += matches.length
      hits.push(`${word} (${matches.length})`)
    }
  })
  return { total, hits }
}

function WaveformCanvas({ analyserRef, active }) {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const analyser = analyserRef.current
    const samples = analyser && new Uint8Array(analyser.fftSize)
    const history = new Float32Array(32)
    let raf = 0
    let lastSample = 0
    let visible = true

    const draw = (now) => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (w <= 68 || !h) return
      ctx.clearRect(0, 0, w, h)

      const isDark = document.documentElement.dataset.theme === 'dark'
      const primary = isDark ? '#60A5FA' : '#1D4ED8'
      const secondary = isDark ? '#22D3EE' : '#0891B2'

      // A short history of peak amplitude travels outward from the microphone.
      if (analyser && !reduce && now - lastSample >= 40) {
        lastSample = now
        analyser.getByteTimeDomainData(samples)
        let peak = 0
        for (const sample of samples) peak = Math.max(peak, Math.abs(sample - 128) / 128)
        history.copyWithin(1, 0)
        history[0] = Math.min(1, Math.sqrt(peak) * 1.65)
      }

      const grad = ctx.createLinearGradient(0, 0, w, 0)
      grad.addColorStop(0, primary)
      grad.addColorStop(0.5, secondary)
      grad.addColorStop(1, isDark ? '#A78BFA' : '#6D28D9')

      const spacing = (w / 2 - 34) / history.length
      const width = spacing * .62
      ctx.fillStyle = grad
      history.forEach((value, i) => {
        const height = 4 + value * h * .72 * (1 - i / 42)
        const offset = 34 + spacing * (i + .5)
        for (const x of [w / 2 - offset, w / 2 + offset]) {
          ctx.beginPath()
          ctx.roundRect(x - width / 2, (h - height) / 2, width, height, width / 2)
          ctx.fill()
        }
      })
      if (!reduce && visible) raf = requestAnimationFrame(draw)
    }

    const resize = () => {
      cancelAnimationFrame(raf)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) draw(performance.now())
    })
    visibility.observe(canvas)
    return () => {
      visibility.disconnect()
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [active, analyserRef, reduce])

  return (
    <canvas
      ref={canvasRef}
      aria-label="Live microphone vocal waveform"
      className="absolute h-[190px] w-full max-w-[440px]"
    />
  )
}

export function SpeakBoothPage() {
  const reduce = useReducedMotion()
  const [topicIdx, setTopicIdx] = useState(0)
  const [phase, setPhase] = useState('idle') // idle | mic | recording | transcribing | scoring | scored
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS)
  const [transcript, setTranscript] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [scorecard, setScorecard] = useState(null)

  const streamRef = useRef(null)
  const audioCtxRef = useRef(null)
  const analyserRef = useRef(null)
  const recognitionRef = useRef(null)
  const timerRef = useRef(null)
  const transcriptRef = useRef('')

  const stopHardware = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = null
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null
        recognitionRef.current.stop()
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {})
      audioCtxRef.current = null
      analyserRef.current = null
    }
  }, [])

  useEffect(() => () => stopHardware(), [stopHardware])

  const finalizeScore = useCallback((elapsedSeconds) => {
    stopHardware()
    setPhase('transcribing')

    setTimeout(() => {
      setPhase('scoring')
      setTimeout(() => {
        const cleanText = transcriptRef.current.trim()
        const words = cleanText ? cleanText.split(/\s+/).filter(Boolean).length : 0
        const duration = Math.max(1, elapsedSeconds)
        const wpm = words ? Math.round((words / duration) * 60) : 0
        const fillers = countFillers(cleanText)

        // Diagnostic cue based purely on measured speaking pace & fillers
        let paceNote = 'No live speech transcript detected in this browser.'
        if (words > 0) {
          if (wpm < 105) paceNote = 'Measured pace — try projecting slightly brisker energy.'
          else if (wpm <= 165) paceNote = 'Ideal conversational pace for clear stage delivery.'
          else paceNote = 'Fast delivery — add intentional pauses between points.'
        }

        setScorecard({
          duration,
          words,
          wpm,
          fillers: fillers.total,
          fillerHits: fillers.hits,
          paceNote,
          speechSupported:
            typeof window !== 'undefined' &&
            Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
        })
        setPhase('scored')
      }, reduce ? 0 : 420)
    }, reduce ? 0 : 320)
  }, [reduce, stopHardware])

  const startChallenge = useCallback(async () => {
    setErrorMsg('')
    setScorecard(null)
    setTranscript('')
    transcriptRef.current = ''
    setSecondsLeft(DURATION_SECONDS)

    if (!navigator?.mediaDevices?.getUserMedia) {
      setErrorMsg(
        'Microphone access is not supported in this browser. Try a modern Chromium or Safari browser over HTTPS/localhost.'
      )
      setPhase('idle')
      return
    }

    setPhase('mic')

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        const audioCtx = new AudioCtx()
        const source = audioCtx.createMediaStreamSource(stream)
        const analyser = audioCtx.createAnalyser()
        analyser.fftSize = 128
        source.connect(analyser)
        audioCtxRef.current = audioCtx
        analyserRef.current = analyser
      }

      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
      if (SpeechRec) {
        try {
          const rec = new SpeechRec()
          rec.continuous = true
          rec.interimResults = true
          rec.lang = 'en-US'
          rec.onresult = (event) => {
            let combined = ''
            for (let i = 0; i < event.results.length; i += 1) {
              combined += `${event.results[i][0].transcript} `
            }
            transcriptRef.current = combined
            setTranscript(combined.trim())
          }
          rec.onerror = () => {}
          rec.start()
          recognitionRef.current = rec
        } catch {
          // continue recording waveform cleanly without live transcript
        }
      }

      setPhase('recording')
      const startedAt = Date.now()
      timerRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startedAt) / 1000)
        const left = Math.max(0, DURATION_SECONDS - elapsed)
        setSecondsLeft(left)
        if (left <= 0) {
          finalizeScore(DURATION_SECONDS)
        }
      }, 250)
    } catch (err) {
      stopHardware()
      setPhase('idle')
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setErrorMsg(
          'Microphone permission was denied. Enable microphone access in your browser settings and try again — nothing is recorded without your permission.'
        )
      } else {
        setErrorMsg('Could not access a microphone device. Check your input device and retry.')
      }
    }
  }, [finalizeScore, stopHardware])

  const cancelChallenge = useCallback(() => {
    if (phase === 'recording' && DURATION_SECONDS - secondsLeft >= 3) {
      finalizeScore(DURATION_SECONDS - secondsLeft)
      return
    }
    stopHardware()
    setPhase('idle')
    setSecondsLeft(DURATION_SECONDS)
  }, [finalizeScore, phase, secondsLeft, stopHardware])

  const resetChallenge = useCallback(() => {
    stopHardware()
    setPhase('idle')
    setSecondsLeft(DURATION_SECONDS)
    setTranscript('')
    transcriptRef.current = ''
    setScorecard(null)
    setErrorMsg('')
  }, [stopHardware])

  const steps = useMemo(
    () => [
      { id: 'mic', label: 'Requesting microphone', icon: Mic },
      {
        id: 'record',
        label: phase === 'recording' ? `Recording · ${secondsLeft}s left` : 'Recording 30 seconds',
        icon: Radio,
      },
      { id: 'transcribe', label: 'Transcribing', icon: FileText },
      { id: 'score', label: 'Scoring fluency', icon: Gauge },
    ],
    [phase, secondsLeft]
  )

  const stepIndex = { mic: 0, recording: 1, transcribing: 2, scoring: 3 }[phase] ?? 0
  const btnStatus = phase === 'scored' ? 'done' : phase === 'idle' ? 'idle' : 'running'
  const ringProgress = 1 - secondsLeft / DURATION_SECONDS

  return (
    <section
      id="view-booth" data-phase={phase}
      className="min-h-[100svh] bg-[var(--iu-bg)] pb-20 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Compact Studio Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: ORVELLE_EASE }}
          className="flex flex-col justify-between gap-4 border-b border-[var(--iu-border-subtle)] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--iu-primary)]">
              Stage Anxiety Annihilator
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--iu-ink)] sm:text-5xl">
              The 30-Second <span className="gradient-word">Speaker Booth</span>
            </h1>
            <p className="text-sm leading-relaxed text-[var(--iu-muted)] sm:text-base">
              Ditch the speech jitters. Click &ldquo;Start 30s Challenge&rdquo;, get a spontaneous
              topic, speak for 30 seconds, and get an instant browser-side diagnostic scorecard.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)] px-3.5 py-2 text-xs font-medium text-[var(--iu-muted)] lg:self-end">
            <Volume2 size={14} className="text-[var(--iu-secondary-text)]" aria-hidden />
            <span>Audio stays local in your browser</span>
          </div>
        </motion.div>

        {/* Studio Split Layout */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* Left Acoustic Stage */}
          <div className="booth-stage glass-panel relative flex min-h-[380px] flex-col items-center justify-between overflow-hidden rounded-3xl p-8">
            <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--iu-muted)]">
              <span>{phase === 'recording' ? '● Live Waveform' : 'Acoustic Stage'}</span>
              <span className="tabular-nums font-bold text-[var(--iu-ink)]">
                00:{String(secondsLeft).padStart(2, '0')}
              </span>
            </div>

            <div className="relative my-6 flex min-h-[210px] w-full flex-1 items-center justify-center">
              <svg className="booth-dial" viewBox="0 0 240 240" fill="none" aria-hidden="true">
                <circle cx="120" cy="120" r="112" stroke="var(--iu-border)" />
                <circle cx="120" cy="120" r="104" stroke="currentColor" strokeWidth="5" strokeDasharray="1 5.5345" opacity=".55" />
                <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="3"
                  strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ringProgress}
                  transform="rotate(-90 120 120)" />
                <g transform="rotate(-22 120 120)">
                  <ellipse cx="120" cy="120" rx="149" ry="43" stroke="currentColor" opacity=".42" />
                  <circle cx="17" cy="89" r="3" fill="currentColor" />
                  <circle cx="223" cy="151" r="3" fill="currentColor" />
                </g>
              </svg>
              {phase === 'recording' && <WaveformCanvas analyserRef={analyserRef} active />}
              <div className="booth-mic" aria-hidden="true">
                <div className="booth-capsule" />
                <div className="booth-stand" />
              </div>
            </div>

            <div className="w-full space-y-3">
              <RunActionButton
                className="booth-action"
                status={btnStatus}
                currentStep={stepIndex}
                steps={steps}
                idleLabel="Start 30s Challenge"
                doneLabel="Scorecard ready"
                onStart={startChallenge}
                onCancel={cancelChallenge}
                onReset={resetChallenge}
              />
              {phase === 'recording' && (
                <p className="text-center text-xs text-[var(--iu-muted)]">
                  Click &times; once you&apos;ve spoken at least 3s to finish early and score.
                </p>
              )}
            </div>
          </div>

          {/* Right Diagnostic Console */}
          <div className="flex flex-col gap-5">
            {/* Topic Box */}
            <div
              id="booth-topic-box"
              className="rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-surface)]/75 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-secondary-text)]">
                  Prompt Topic · {topicIdx + 1} / {BOOTH_TOPICS.length}
                </p>
                <button
                  type="button"
                  disabled={phase === 'recording' || phase === 'mic'}
                  onClick={() => setTopicIdx((i) => (i + 1) % BOOTH_TOPICS.length)}
                  className="touch-topic inline-flex items-center gap-1.5 rounded-full border border-[var(--iu-border)] bg-[var(--iu-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--iu-ink)] transition-colors hover:border-[var(--iu-primary)] disabled:opacity-45 cursor-pointer"
                >
                  <Shuffle size={12} aria-hidden />
                  Next Topic
                </button>
              </div>
              <p
                key={topicIdx}
                id="booth-topic-text"
                className="mt-4 font-display text-xl font-bold leading-snug text-[var(--iu-ink)] sm:text-2xl"
              >
                &ldquo;{BOOTH_TOPICS[topicIdx]}&rdquo;
              </p>
            </div>

            {/* Permission / Browser fallback notice */}
            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-[var(--iu-ink)]"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Live Transcript Stream */}
            <div
              id="booth-live-stream-box"
              className="flex-1 rounded-3xl border border-[var(--iu-border-subtle)] bg-[var(--iu-bg)] p-6"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-muted)]">
                Live Speech Transcript
              </p>
              <p
                id="booth-live-stream-text"
                aria-live="polite"
                className="mt-3 min-h-[76px] text-sm leading-relaxed text-[var(--iu-ink)]/85 sm:text-base"
              >
                {transcript ||
                  (phase === 'recording'
                    ? 'Listening… speak clearly into your microphone.'
                    : 'Your live transcript appears here once recording starts (when your browser supports SpeechRecognition).')}
              </p>
            </div>

            {/* Diagnostic Scorecard */}
            {scorecard && (
              <motion.div
                id="booth-scorecard"
                aria-live="polite"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: ORVELLE_EASE }}
                className="rounded-3xl border border-[var(--iu-primary)]/35 bg-[var(--iu-primary-soft)] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--iu-primary)]">
                      Speech Completed
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-[var(--iu-ink)]">
                      Your Up-Skilling Diagnostic
                    </h2>
                  </div>
                  <button
                    id="btn-booth-reset"
                    type="button"
                    onClick={resetChallenge}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--iu-primary)] px-4 py-2 text-xs font-semibold text-[var(--iu-primary-fg)] cursor-pointer"
                  >
                    <RotateCcw size={13} aria-hidden />
                    Try Again
                  </button>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl bg-[var(--iu-bg)] p-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                      Duration
                    </dt>
                    <dd className="mt-1 font-display text-xl font-extrabold tabular-nums text-[var(--iu-ink)]">
                      {scorecard.duration}s
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[var(--iu-bg)] p-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                      Words
                    </dt>
                    <dd className="mt-1 font-display text-xl font-extrabold tabular-nums text-[var(--iu-ink)]">
                      {scorecard.words}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[var(--iu-bg)] p-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                      Pace (WPM)
                    </dt>
                    <dd className="mt-1 font-display text-xl font-extrabold tabular-nums text-[var(--iu-ink)]">
                      {scorecard.wpm}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-[var(--iu-bg)] p-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--iu-muted)]">
                      Fillers
                    </dt>
                    <dd className="mt-1 font-display text-xl font-extrabold tabular-nums text-[var(--iu-ink)]">
                      {scorecard.fillers}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-sm text-[var(--iu-ink)]/85">{scorecard.paceNote}</p>
                {scorecard.fillerHits.length > 0 && (
                  <p className="mt-1.5 font-mono text-xs text-[var(--iu-muted)]">
                    Detected fillers: {scorecard.fillerHits.join(' · ')}
                  </p>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpeakBoothPage
