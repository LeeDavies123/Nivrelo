const STEPS = [
  'Morning brief',
  'Content calendar',
  'Customer follow-up',
  'Bug fix',
  'Process automation',
  'Full feature build',
]

/**
 * Section 5 — "Range of Work". A labelled horizontal progression (not a
 * flat grid) so the ORDER communicates simple-to-complex, matching the
 * pattern from Relevance AI's autonomy-level spectrum (Rachel's
 * competitive research, 2026-07-02). Deliberately light section — doesn't
 * need heavy visual treatment relative to Always On.
 */
export function RangeOfWork() {
  return (
    <section className="bg-[#F5F4F0] px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-11">
          <div className="font-manrope text-[#00C9A7] text-xs font-bold tracking-widest uppercase mb-3">
            Simple to complex
          </div>
          <h2 className="font-manrope font-extrabold text-[#1B2B4B] text-[clamp(1.5rem,3.6vw,2rem)] mb-2.5 tracking-tight">
            From a quick update to a full system build.
          </h2>
          <p className="text-[#1B2B4B]/60 text-[14.5px]">
            The same workforce handles all of it.
          </p>
        </div>

        <div className="relative pt-7">
          <div
            className="hidden sm:block absolute top-[38px] left-[4%] right-[4%] h-[2px]"
            style={{ background: 'linear-gradient(90deg, rgba(27,43,75,0.15), #00C9A7)' }}
            aria-hidden="true"
          />
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-x-2 gap-y-6 relative">
            {STEPS.map((step, i) => (
              <div key={step} className="text-center">
                <div
                  className="w-3.5 h-3.5 rounded-full mx-auto mb-3.5 relative z-10 border-2"
                  style={{
                    background: i === STEPS.length - 1 ? '#00C9A7' : 'white',
                    borderColor: '#00C9A7',
                  }}
                  aria-hidden="true"
                />
                <div className="text-[12.5px] font-bold text-[#1B2B4B]">{step}</div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[11px] uppercase tracking-widest font-bold text-[#1B2B4B]/40 mt-6">
            <span>Simple</span>
            <span>Complex</span>
          </div>
        </div>
      </div>
    </section>
  )
}
