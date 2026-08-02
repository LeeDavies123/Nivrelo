'use client'

import { motion, useReducedMotion } from 'framer-motion'

const values = [
  {
    heading: "Don't replace people.",
    body: 'Other AI platforms sell you a way to avoid hiring. We build a team that makes the people you do hire more effective.',
    icon: 'people' as const,
  },
  {
    heading: 'Empower them.',
    body: 'Every agent exists to remove repetitive work, not headcount. Time saved goes back to the people doing the thinking.',
    icon: 'spark' as const,
  },
  {
    heading: 'Prove it first.',
    body: 'Every recommendation we make has already run inside Nivrelo. If it doesn’t work for us, we don’t sell it to you.',
    icon: 'flask' as const,
  },
]

function ValueIcon({ type }: { type: (typeof values)[number]['icon'] }) {
  const common = { fill: 'none', stroke: 'var(--accent)', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (type) {
    case 'people':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" {...common}>
          <circle cx="8.5" cy="8" r="3" />
          <circle cx="16" cy="9" r="2.4" />
          <path d="M3.5 19c0-3 2.2-5 5-5s5 2 5 5" />
          <path d="M14.5 19c0-2.2 1.6-4 4-4s4 1.8 4 4" />
        </svg>
      )
    case 'spark':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" {...common}>
          <path d="M13 3l-7 10h5l-1 8 7-11h-5l1-7z" />
        </svg>
      )
    case 'flask':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" {...common}>
          <path d="M9 3h6" />
          <path d="M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3" />
          <path d="M7.5 15h9" />
        </svg>
      )
  }
}

export function ValueProposition() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="py-24 px-6" style={{ background: 'var(--surface-0-veil)' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>
            Why Digital Workers
          </div>
          <h2 className="font-manrope font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Not another AI tool. A teammate that owns the outcome.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {values.map((v, i) => (
            <motion.div
              key={v.heading}
              className="glass-panel p-7 transition-colors duration-300"
              style={{ borderColor: 'var(--border-subtle)' }}
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : i * 0.12 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4, borderColor: 'var(--accent-border)' }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-5"
                style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}
              >
                <ValueIcon type={v.icon} />
              </div>
              <h3 className="font-manrope font-extrabold text-lg mb-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {v.heading}
              </h3>
              <p className="text-[14.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {v.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
