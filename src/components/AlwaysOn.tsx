interface FeedEntry {
  time: string
  text: string
  severity: 'routine' | 'caught' | 'done'
}

const FEED: FeedEntry[] = [
  {
    time: '05:47',
    text: "Bex flagged a 12% overnight drop in signups. Investigating before your team logs on.",
    severity: 'caught',
  },
  {
    time: '06:15',
    text: 'Quinn caught a broken checkout link — fixed before a single customer saw it.',
    severity: 'caught',
  },
  { time: '07:30', text: "Maya finalised this week's content calendar.", severity: 'routine' },
  {
    time: '09:02',
    text: "Ivan flagged an expiring compliance certificate — three weeks' notice given.",
    severity: 'caught',
  },
  { time: '11:45', text: 'Blake shipped a bug fix to the booking form.', severity: 'done' },
  { time: '14:20', text: 'Bex published the weekly pulse report.', severity: 'done' },
  {
    time: '22:10',
    text: "Preston reallocated a delayed task before it affected the deadline.",
    severity: 'done',
  },
]

const SEVERITY_STYLE: Record<FeedEntry['severity'], { bg: string; color: string; icon: string }> = {
  routine: { bg: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', icon: '·' },
  caught: { bg: '#F59E0B', color: '#1B2B4B', icon: '⚠' },
  done: { bg: '#00C9A7', color: '#1B2B4B', icon: '✓' },
}

/**
 * Section 4 — "Always On". The single most important new section: proves
 * the workforce is autonomous and continuous, not just reactive to the
 * Workshop Demo's chat. See Build Brief v1.3 and Design Brief (New
 * Sections) v1.0 for the reasoning.
 *
 * REQUIRED caption below the feed — do not remove. Accuracy requirement:
 * this is an illustrative example, not real client data (copy v1.3).
 */
export function AlwaysOn() {
  const lastIndex = FEED.length - 1

  return (
    <section className="bg-[#1B2B4B] px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-11">
          <div className="font-manrope text-[#00C9A7] text-xs font-bold tracking-widest uppercase mb-3">
            24/7, not 9–5
          </div>
          <h2 className="font-manrope font-extrabold text-white text-[clamp(1.5rem,3.6vw,2rem)] mb-2.5 tracking-tight">
            Always on. Always watching.
          </h2>
          <p className="text-white/60 text-[14.5px]">
            While your team sleeps, the workforce doesn&apos;t.
          </p>
        </div>

        <div className="relative max-w-lg mx-auto">
          <div
            className="absolute left-[19px] top-1.5 bottom-1.5 w-px"
            style={{ background: 'rgba(255,255,255,0.12)' }}
            aria-hidden="true"
          />
          <ul className="flex flex-col gap-[22px]">
            {FEED.map((entry, i) => {
              const style = SEVERITY_STYLE[entry.severity]
              const isLatest = i === lastIndex
              return (
                <li key={entry.time} className="relative flex gap-4">
                  <span
                    className="w-[38px] h-[38px] rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-extrabold z-10"
                    style={{
                      background: style.bg,
                      color: style.color,
                      border: '2px solid #1B2B4B',
                      boxShadow: isLatest ? '0 0 0 4px rgba(0,201,167,0.15)' : undefined,
                    }}
                    aria-hidden="true"
                  >
                    {style.icon}
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold text-white/40 font-mono mb-0.5">
                      {entry.time}
                    </div>
                    <div className="text-sm text-white/85 leading-relaxed">{entry.text}</div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <p className="text-center text-[11.5px] text-white/35 italic mt-5">
          Illustrative example — not live client data.
        </p>
      </div>
    </section>
  )
}
