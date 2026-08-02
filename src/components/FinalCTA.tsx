'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

export function FinalCTA() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-28 px-6 text-center overflow-hidden" style={{ background: 'var(--surface-1-veil)' }}>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 700px 400px at 50% 50%, rgba(0,201,167,0.06), transparent 65%)',
        }}
      />

      <motion.div
        className="relative z-10"
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
      >
        <h2
          className="font-manrope font-extrabold text-[clamp(1.6rem,3.6vw,2.5rem)] mb-8 max-w-lg mx-auto tracking-tight leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Ready to see what your business looks like with a Digital Workforce?
        </h2>
        <Link href="/free-assessment" className="btn-premium-primary">
          Start your free AI Maturity Assessment
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </motion.div>
    </section>
  )
}
