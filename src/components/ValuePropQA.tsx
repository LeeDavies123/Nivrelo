'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const QA_PAIRS = [
  {
    q: 'Would you like to multiply what your team can get done?',
    a: 'Nivrelo adds a full digital workforce alongside your team — working around the clock, not replacing anyone.',
  },
  {
    q: "Tired of the mundane tasks eating your team's time?",
    a: 'The agents pick up the repetitive work, so your people can focus on what actually needs a human.',
  },
  {
    q: 'Wish you knew about problems before your customers did?',
    a: 'The workforce is watching 24/7 — catching issues and reporting them before they become bigger.',
  },
]

const CYCLE_MS = 5500

/**
 * Section 8 — Value Prop Q&A. Crossfades one pair at a time. Qualitative
 * claims only, no cost multiples or hard numbers — confirmed by Lee,
 * 2026-07-01. Respects prefers-reduced-motion by showing all 3 pairs
 * statically instead of auto-cycling.
 */
export function ValuePropQA() {
  const [index, setIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % QA_PAIRS.length)
    }, CYCLE_MS)
    return () => clearInterval(interval)
  }, [shouldReduceMotion])

  if (shouldReduceMotion) {
    return (
      <section className="bg-[#1B2B4B] px-6 py-20">
        <div className="max-w-xl mx-auto">
          <h2 className="font-manrope font-extrabold text-white text-[clamp(1.5rem,3.6vw,2rem)] text-center mb-11 tracking-tight">
            A few questions worth asking yourself
          </h2>
          <div className="flex flex-col gap-4">
            {QA_PAIRS.map((pair) => (
              <div
                key={pair.q}
                className="bg-white/6 border border-white/10 rounded-2xl p-6"
              >
                <div className="text-[#00C9A7] text-xs font-bold uppercase tracking-wide mb-2.5">Q</div>
                <div className="text-white text-lg font-semibold mb-3 leading-snug">{pair.q}</div>
                <div className="text-white/65 text-sm leading-relaxed">{pair.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-[#1B2B4B] px-6 py-20">
      <div className="max-w-xl mx-auto">
        <h2 className="font-manrope font-extrabold text-white text-[clamp(1.5rem,3.6vw,2rem)] text-center mb-11 tracking-tight">
          A few questions worth asking yourself
        </h2>

        <div className="relative min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
              className="bg-white/6 border border-[#00C9A7] rounded-2xl p-7 absolute inset-0"
            >
              <div className="text-[#00C9A7] text-xs font-bold uppercase tracking-wide mb-3">
                Q
              </div>
              <div className="text-white text-xl font-semibold mb-4 leading-snug">
                {QA_PAIRS[index].q}
              </div>
              <div className="text-white/65 text-sm leading-relaxed">{QA_PAIRS[index].a}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {QA_PAIRS.map((pair, i) => (
            <button
              key={pair.q}
              onClick={() => setIndex(i)}
              aria-label={`Show question ${i + 1}`}
              className="w-2 h-2 rounded-full transition-colors"
              style={{ background: i === index ? '#00C9A7' : 'rgba(255,255,255,0.2)' }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
