'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface LogoMarkProps {
  size?: number
  className?: string
}

/**
 * Nivrelo logo mark — dot/node motif: central dot, orbit ring, six satellite
 * dots. Cyan-to-purple gradient reserved exclusively for this mark and the
 * wordmark (Brand Strategy v1.2).
 *
 * Default size bumped to 112px for the hero (was 52px — was getting lost
 * against the full-height hero section). Consider a smaller override on
 * narrow viewports, e.g. <LogoMark size={76} /> under a ~480px breakpoint —
 * left as a judgment call per the build brief.
 */
export function LogoMark({ size = 112, className = '' }: LogoMarkProps) {
  const shouldReduceMotion = useReducedMotion()

  const satellites = [
    { cx: 50, cy: 16 },
    { cx: 84, cy: 50 },
    { cx: 50, cy: 84 },
    { cx: 16, cy: 50 },
    { cx: 74, cy: 26 },
    { cx: 26, cy: 74 },
  ]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Nivrelo"
    >
      <defs>
        <linearGradient id="nivrelo-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      <motion.circle
        cx="50"
        cy="50"
        r="34"
        fill="none"
        stroke="url(#nivrelo-logo-gradient)"
        strokeWidth="1"
        opacity="0.5"
        initial={shouldReduceMotion ? { rotate: 0 } : { rotate: 0 }}
        animate={shouldReduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={shouldReduceMotion ? undefined : { duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '50% 50%' }}
      />

      <motion.circle
        cx="50"
        cy="50"
        r="7"
        fill="url(#nivrelo-logo-gradient)"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      {satellites.map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r="4"
          fill="url(#nivrelo-logo-gradient)"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.3 + i * 0.1 }}
        />
      ))}
    </svg>
  )
}
