import Link from 'next/link'
import { featuredAgents, publicAgentCount } from '@/lib/agents' // ADJUST PATH if agents.ts lives elsewhere in the repo
import { AgentCard } from './AgentCard'
import { ScrollReveal } from './ScrollReveal'

/**
 * Corrected in Build Brief v1.1: this section uses the codebase's existing
 * `featuredAgents` export (Rachel, Archer, Blake, Felix, Darcy, Bex) — not
 * the earlier drafted set from copy v1.0/v1.1. Do not hardcode a different
 * list here; if the featured set ever changes, change it in agents.ts and
 * this section updates automatically.
 *
 * Kept as a Server Component — AgentCard uses `fs` to check for portrait
 * files server-side, which can't be bundled into a Client Component. Scroll
 * reveals are applied via the ScrollReveal client wrapper instead of making
 * this whole section 'use client'.
 */
export function WorkforceShowcase() {
  return (
    <section id="workforce" className="px-6 py-24" style={{ background: 'var(--surface-1-veil)' }}>
      <div className="max-w-5xl mx-auto">
        <ScrollReveal className="text-center max-w-xl mx-auto mb-12">
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>
            Meet the workforce
          </div>
          <h2 className="font-manrope font-extrabold text-[clamp(1.6rem,4vw,2.25rem)] mb-2.5 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Meet {featuredAgents.length} of our {publicAgentCount} AI teammates
          </h2>
          <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
            The full workforce runs Nivrelo itself, every day, before it ever reaches a client.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {featuredAgents.map((agent, i) => (
            <ScrollReveal key={agent.code} variant="blur" delay={i * 0.08} className="h-full">
              <AgentCard agent={agent} />
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-9">
          <Link
            href="/workforce"
            className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline group"
            style={{ color: 'var(--accent)' }}
          >
            See the full workforce
            <svg
              width="14" height="14" viewBox="0 0 16 16" fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
