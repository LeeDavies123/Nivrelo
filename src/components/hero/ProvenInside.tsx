'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { totalAgentCount } from '@/lib/agents'

// Deliberately not a "trusted by" client-logo bar — Nivrelo doesn't have
// external client logos yet (see Trust.tsx's own comment: a stat callout
// was previously removed here for failing the Constitutional Test as an
// unverifiable claim). Every number below is real and already stated
// elsewhere on the site (Trust.tsx, /constitution) — this just gives that
// same proof the visual weight a "trusted by" strip usually carries.
const facts = [
  {
    value: String(totalAgentCount),
    label: 'Digital Workers',
    detail: "running Nivrelo's own operations, every day",
  },
  {
    value: '7',
    label: 'question Constitutional Test',
    detail: 'applied to every decision before it ships',
  },
  {
    value: '1',
    label: 'human sign-off',
    detail: 'every output reviewed before a client sees it',
  },
]

export function ProvenInside() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-16 px-6" style={{ background: 'var(--surface-1-veil)', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="text-[15px] mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          We don&apos;t ask you to trust a pitch. We run this ourselves, first.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 mb-10">
          {facts.map((fact, i) => (
            <motion.div
              key={fact.label}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : i * 0.1 }}
            >
              <div className="font-manrope font-extrabold text-4xl mb-1.5" style={{ color: 'var(--text-primary)' }}>
                {fact.value}
              </div>
              <div className="text-[13.5px] font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                {fact.label}
              </div>
              <div className="text-[12.5px]" style={{ color: 'var(--text-tertiary)' }}>
                {fact.detail}
              </div>
            </motion.div>
          ))}
        </div>

        <Link
          href="/constitution"
          className="text-[13.5px] font-semibold hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          Read the full Constitution →
        </Link>
      </div>
    </section>
  )
}
