'use client'

import { motion, useReducedMotion } from 'framer-motion'

const steps = [
  {
    title: 'Free Assessment',
    body: "See where AI can help — and where it can't.",
  },
  {
    title: 'Discovery Audit — £997',
    body: 'A structured deep-dive into your processes.',
  },
  {
    title: 'Managed Service',
    body: 'Built and operated by us — not something your team has to learn to configure.',
  },
  {
    title: 'Ongoing Partnership',
    body: 'Reporting and learning, month over month.',
  },
]

const lineDuration = 0.9

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="px-6 py-24" style={{ background: 'var(--surface-0-veil)' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 max-w-lg mx-auto"
        >
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>
            How it works
          </div>
          <h2 className="font-manrope font-extrabold text-[clamp(1.6rem,4vw,2.25rem)] tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
            We build it. We run it. You don&apos;t configure anything.
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Every competitor in this space hands you a platform and a canvas. We hand you a
            team that already knows what it&apos;s doing.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 sm:grid-cols-4 gap-10 sm:gap-6">
          {/* Orbit-ring motif reused as the connecting line — dotted circular
              path rather than a plain line, per the design direction. Hidden
              on mobile (single column) since it has nothing to connect. */}
          <motion.div
            aria-hidden
            className="hidden sm:block absolute top-[22px] left-[6%] right-[6%] h-px"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.25) 1.5px, transparent 1.5px)',
              backgroundSize: '14px 1px',
              backgroundRepeat: 'repeat-x',
              transformOrigin: 'left',
            }}
            initial={shouldReduceMotion ? undefined : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: lineDuration, ease: 'easeOut' }}
          />

          {steps.map((step, i) => {
            // Delay each step so it "lights up" roughly as the connector
            // line's leading edge reaches its position, tying the line
            // growth and step reveal into one motion instead of two
            // separate, disconnected effects.
            const delay = shouldReduceMotion ? 0 : (i / (steps.length - 1)) * lineDuration * 0.75

            return (
              <motion.div
                key={step.title}
                className="relative text-center"
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay }}
              >
                <motion.div
                  className="w-11 h-11 rounded-full mx-auto mb-4 relative z-10 flex items-center justify-center"
                  style={{ background: 'var(--surface-0)', border: '2px solid var(--accent)' }}
                  initial={shouldReduceMotion ? undefined : { scale: 0.6 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.4, delay: delay + 0.1, type: 'spring', stiffness: 300, damping: 18 }}
                >
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent)' }} />
                </motion.div>
                <h4 className="font-manrope text-[14.5px] font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  {step.title}
                </h4>
                <p className="text-[12.5px]" style={{ color: 'var(--text-tertiary)' }}>
                  {step.body}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
