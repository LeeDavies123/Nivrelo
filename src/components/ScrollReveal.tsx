'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  variant?: 'fade-up' | 'blur'
  delay?: number
  className?: string
}

/**
 * Client-only motion wrapper so Server Components (like AgentCard, which
 * uses `fs` to check for portrait files) can still get scroll-triggered
 * reveals without themselves becoming Client Components — a Client
 * Component can't directly import a Server Component that touches
 * server-only APIs, but it CAN receive one as `children`.
 */
export function ScrollReveal({ children, variant = 'fade-up', delay = 0, className }: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion()

  const initial =
    variant === 'blur' ? { opacity: 0, filter: 'blur(8px)' } : { opacity: 0, y: 16 }
  const animate =
    variant === 'blur' ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 1, y: 0 }

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? undefined : initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  )
}
