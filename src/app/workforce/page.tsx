import Link from 'next/link'
import type { Metadata } from 'next'
import { publicTier1, publicTier2, publicTier3, publicAgentCountWord } from '@/lib/agents'
import { agentDetails } from '@/lib/workforceContent'
import { AgentCard } from '@/components/AgentCard'
import { WorkforceConnectivityBackground } from '@/components/WorkforceConnectivityBackground'

const capitalisedCount = publicAgentCountWord.charAt(0).toUpperCase() + publicAgentCountWord.slice(1)

export const metadata: Metadata = {
  title: `${capitalisedCount} Specialists, One Brain | Nivrelo`,
  description:
    `Every one of Nivrelo's ${publicAgentCountWord} public-facing agents has a defined role, a defined output, and a defined set of people it works with. Meet the full Digital Workforce.`,
}

const tierGroups = [
  { label: 'Tier 1 — Foundation', agents: publicTier1 },
  { label: 'Tier 2 — Operational', agents: publicTier2 },
  { label: 'Tier 3 — Governance & Specialist', agents: publicTier3 },
]

export default function WorkforcePage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <div className="max-w-5xl mx-auto">
        {/* ── SELLING INTRO ─────────────────────────────────────────────── */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="font-manrope font-extrabold text-white text-[clamp(2rem,5vw,3rem)] mb-6 tracking-tight leading-[1.1]">
            {capitalisedCount} specialists. One brain.
          </h1>
          <p className="text-white/65 text-[15px] leading-relaxed mb-3">
            Every one of these {publicAgentCountWord} agents has a defined role, a defined output,
            and a defined set of people it works with — human and digital. Nothing runs in
            isolation. When a job comes in, the right combination of agents is called in
            automatically: research feeds architecture, architecture feeds build, build feeds QA,
            and every step is logged.
          </p>
          <p className="text-white/65 text-[15px] leading-relaxed mb-3">
            Every agent also learns on its own — Lexi, our Learning Agent, watches everything that
            happens across the workforce and turns it into better prompts, better SOPs and fewer
            repeated mistakes. And nothing important gets decided by a single AI opinion: agents
            question each other&apos;s work before it ships — QA verifies independently rather than
            taking Build&apos;s word for it, Architecture won&apos;t guess at an ambiguous brief,
            Research won&apos;t stop at the first answer it finds.
          </p>
          <p className="text-white/65 text-[15px] leading-relaxed mb-8">
            Every output, from every agent, is checked against the same 7-question Constitutional
            Test before it goes anywhere near a client. That&apos;s not a slogan — it&apos;s the
            actual gate every agent runs through, every time.
          </p>
          <p className="text-[#00C9A7] text-sm font-bold">
            This is what&apos;s running underneath. Meet the team.
          </p>
        </div>

        {/* ── CARD GRID + CONNECTIVITY BACKGROUND ──────────────────────── */}
        <div className="relative">
          <WorkforceConnectivityBackground />

          <div className="relative z-10">
            {tierGroups.map((group) => (
              <div key={group.label} className="mb-16 last:mb-0">
                <h2 className="font-manrope text-white/50 text-xs font-bold tracking-widest uppercase mb-6">
                  {group.label}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {group.agents.map((agent) => (
                    <AgentCard key={agent.code} agent={agent} detail={agentDetails[agent.code]} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM CTA ────────────────────────────────────────────────── */}
        <div className="text-center mt-8 pt-12 border-t border-white/8">
          <p className="text-white text-lg font-semibold mb-5">
            Curious what these {publicAgentCountWord} could do for you?
          </p>
          <Link
            href="/free-assessment"
            className="inline-block bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-[26px] py-3.5 rounded-xl hover:brightness-95 transition"
          >
            Start your free AI Maturity Assessment
          </Link>
          <div className="mt-6">
            <Link href="/" className="text-[#00C9A7] text-sm font-semibold hover:underline">
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
