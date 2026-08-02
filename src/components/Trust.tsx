'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

const pillars = [
  {
    heading: 'A compliance gate, not a checkbox',
    body: 'Every new project is reviewed by our Compliance & Risk lead before build begins — a GDPR and data protection review, plus an ethical AI checklist applied to every deployment.',
    icon: 'shield' as const,
  },
  {
    heading: 'Data minimisation by default',
    body: 'We collect only what a project genuinely needs, on a consent-only basis. You can request access, correction or erasure of your data at any time.',
    icon: 'lock' as const,
  },
  {
    heading: 'Human oversight, built in',
    body: 'Every Digital Workforce ships with defined limits on what each agent can do — clear responsibilities, guardrails, and a person accountable for every decision that matters.',
    icon: 'eye' as const,
  },
]

function TrustIcon({ type }: { type: (typeof pillars)[number]['icon'] }) {
  const common = { fill: 'none', stroke: 'var(--accent)', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (type) {
    case 'shield':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" {...common}>
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
          <path d="M9 12l2 2 4-4.5" />
        </svg>
      )
    case 'lock':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" {...common}>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
        </svg>
      )
    case 'eye':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" {...common}>
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="2.6" />
        </svg>
      )
  }
}

export function Trust() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="py-24 px-6" style={{ background: 'var(--surface-1-veil)' }}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>
            Security &amp; trust
          </div>
          <h2 className="font-manrope font-extrabold text-[clamp(1.6rem,3.6vw,2.25rem)] tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
            Every project clears compliance before it clears build.
          </h2>
          <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Trust isn&apos;t a claim on a page — it&apos;s a gate every project has to pass
            through before it reaches you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.heading}
              className="glass-panel p-6"
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : i * 0.1 }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-4"
                style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}
              >
                <TrustIcon type={pillar.icon} />
              </div>
              <h3 className="font-manrope font-bold text-[15.5px] mb-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {pillar.heading}
              </h3>
              <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-6 justify-center">
          <Link href="/privacy-policy" className="text-sm font-semibold hover:underline" style={{ color: 'var(--accent)' }}>
            Read the Privacy Policy →
          </Link>
          <Link href="/constitution" className="text-sm font-semibold hover:underline" style={{ color: 'var(--accent)' }}>
            Read the full Constitution →
          </Link>
        </div>
      </div>
    </section>
  )
}

// Previously: paragraph copy repeating the "16 agents / 7-question test"
// narrative already covered (with more visual weight) by the ProvenInside
// section near the top of the page. Reframed 2026-07-03 into the site's
// actual Security & Trust content — Ivan's (Compliance & Risk) real review
// gate, the Constitution's guardrails promise, and /privacy-policy — rather
// than repeating the earlier stat. No stat callout re-added here: one was
// removed in copy v1.1/1.2 for failing the Constitutional Test as an
// unverifiable claim; don't add one back without a real metric and Lee's
// sign-off.
