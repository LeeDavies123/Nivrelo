import fs from 'fs'
import path from 'path'
import Image from 'next/image'
import type { Agent } from '@/types'
import type { AgentDetail } from '@/lib/workforceContent'

interface AgentCardProps {
  agent: Agent
  detail?: AgentDetail
}

// A few brand-consistent fallback colors, cycled by name so it's stable
// rather than random on every render.
const FALLBACK_COLORS = ['#38BDF8', '#64748B', '#EF4444', '#00C9A7', '#A855F7', '#F59E0B']

function fallbackColor(name: string) {
  return FALLBACK_COLORS[name.charCodeAt(0) % FALLBACK_COLORS.length]
}

/**
 * Checks whether the portrait file actually exists in /public before
 * trying to render it. Runs server-side (this is a Server Component) so
 * there's no client-side flash of a broken image — if the file's missing,
 * we show initials instead. The moment a real file lands in public/agents,
 * this automatically starts showing it with zero code changes needed.
 */
function portraitExists(portraitPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', portraitPath))
  } catch {
    return false
  }
}

/**
 * Shared card used in two places: the homepage Workforce Showcase (6
 * featured agents, one-line tagline) and the /workforce directory (all 15
 * public agents, three-block `detail` content when supplied). Per the
 * design brief: name + role top-left, portrait top-right — only the
 * description density below changes between the two contexts.
 */
export function AgentCard({ agent, detail }: AgentCardProps) {
  // "what" copy in agents.ts is one sentence-block; split on ". " for the
  // short-line rhythm from the design direction. Trailing period re-added.
  const lines = agent.what
    .split('. ')
    .filter(Boolean)
    .map((line, i, arr) => (line.endsWith('.') ? line : `${line}${i < arr.length - 1 ? '.' : ''}`))

  const hasPortrait = portraitExists(agent.portrait.card)
  const initials = agent.name.slice(0, 2).toUpperCase()

  return (
    <div className="group h-full flex flex-col bg-white/5 border border-white/8 rounded-2xl p-[22px] transition-all duration-300 hover:border-[#00C9A7] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.35)]">
      <div className="flex items-start justify-between gap-3.5 mb-[18px]">
        <div>
          <h4 className="font-manrope text-white text-[17px] font-semibold mb-1">{agent.name}</h4>
          <div className="text-[#00C9A7] text-[13.5px] font-bold leading-snug">
            {agent.role}
          </div>
        </div>
        {hasPortrait ? (
          <Image
            src={agent.portrait.card}
            alt={agent.name}
            width={64}
            height={64}
            className="rounded-full object-cover border-2 border-white/15 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-16 h-16 rounded-full border-2 border-white/15 flex-shrink-0 flex items-center justify-center text-[#1B2B4B] font-extrabold text-sm transition-transform duration-300 group-hover:scale-105"
            style={{ background: fallbackColor(agent.name) }}
            aria-label={agent.name}
          >
            {initials}
          </div>
        )}
      </div>
      {detail ? (
        <div className="flex flex-col gap-3">
          <div>
            <div className="text-[#00C9A7] text-[11px] font-bold uppercase tracking-wider mb-1">What they do</div>
            <p className="text-white/70 text-[14px] leading-relaxed">{detail.doWhat}</p>
          </div>
          <div>
            <div className="text-[#00C9A7] text-[11px] font-bold uppercase tracking-wider mb-1">What they produce</div>
            <p className="text-white/70 text-[14px] leading-relaxed">{detail.produce}</p>
          </div>
          <div>
            <div className="text-[#00C9A7] text-[11px] font-bold uppercase tracking-wider mb-1">Who they work with</div>
            <p className="text-white/70 text-[14px] leading-relaxed">{detail.workWith}</p>
          </div>
        </div>
      ) : (
        <div className="text-white/70 text-[14.5px] leading-relaxed space-y-0.5">
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
