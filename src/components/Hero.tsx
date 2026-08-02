'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { DigitalWorkforceVisualization } from './hero/DigitalWorkforceVisualization'

const headline = 'AI that works alongside people.'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}
const word = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-32"
      style={{ background: 'var(--surface-0-veil)' }}
    >
      {/* Ambient background — soft, low-opacity radial glow. No hard edges,
          no bright saturation, per the "refined not flashy" brief. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 900px 500px at 50% 15%, rgba(0,201,167,0.07), transparent 60%)',
        }}
      />
      <div className="premium-grain" aria-hidden="true" />

      <div className="relative z-10 max-w-3xl text-center mb-16">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-6"
          style={{ color: 'var(--text-tertiary)' }}
        >
          Digital Workforce Platform
        </motion.div>

        <motion.h1
          variants={shouldReduceMotion ? undefined : container}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'show'}
          className="font-manrope font-extrabold text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.05] tracking-tight mb-6 flex flex-wrap justify-center gap-x-[0.28em]"
          style={{ color: 'var(--text-primary)' }}
        >
          {headline.split(' ').map((w, i) => (
            <motion.span key={i} variants={shouldReduceMotion ? undefined : word} className="inline-block">
              {w}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.75 }}
          className="text-lg mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          Nivrelo builds Digital Workers — not simple assistants — that join your team, carry
          real work end to end, and get better every week.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.9 }}
          className="flex flex-wrap gap-3.5 justify-center"
        >
          <Link href="/free-assessment" className="btn-premium-primary">
            Start your free AI Maturity Assessment
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <a href="#workforce" className="btn-premium-ghost">
            See how it works
          </a>
        </motion.div>
      </div>

      <motion.div
        className="relative z-10 w-full"
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: shouldReduceMotion ? 0 : 1.05 }}
      >
        <DigitalWorkforceVisualization />
      </motion.div>
    </section>
  )
}
