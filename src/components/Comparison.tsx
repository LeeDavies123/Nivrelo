const ROWS = [
  { label: 'Hours', traditional: '9–5, weekdays', nivrelo: '24/7, every day' },
  { label: 'Capacity', traditional: 'One task at a time', nivrelo: 'Dozens of tasks in parallel' },
  {
    label: 'Catching issues',
    traditional: 'Noticed when someone finds it',
    nivrelo: 'Flagged the moment it happens',
  },
  { label: 'Onboarding', traditional: 'Weeks of ramp-up', nivrelo: 'Live from day one' },
  {
    label: 'Reporting',
    traditional: "Manual, when there's time",
    nivrelo: 'Automatic, on schedule',
  },
]

/**
 * Section 6 — Traditional Team vs Digital Workforce comparison.
 *
 * TONE WARNING (Design Brief, New Sections v1.0): this must read as
 * complementary, not as "humans are worse." Deliberately avoids red/green
 * pass-fail styling or crossed-out icons — the Nivrelo column gets a
 * quiet teal accent bar, nothing more adversarial than that. The closing
 * line does real work reinforcing this — don't remove it.
 */
export function Comparison() {
  return (
    <section className="bg-[#F5F4F0] px-6 pt-5 pb-20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-11">
          <div className="font-manrope text-[#00C9A7] text-xs font-bold tracking-widest uppercase mb-3">
            Complementary, not competing
          </div>
          <h2 className="font-manrope font-extrabold text-[#1B2B4B] text-[clamp(1.5rem,3.6vw,2rem)] mb-2.5 tracking-tight">
            Where people shine. Where the workforce backs them up.
          </h2>
          <p className="text-[#1B2B4B]/60 text-[14.5px]">
            Not a replacement — a second layer working underneath your team.
          </p>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden border border-[#1B2B4B]/8">
          <div className="grid grid-cols-[1.1fr_1fr_1fr] items-center bg-[#1B2B4B]/[0.03]">
            <div className="px-[18px] py-3.5" />
            <div className="px-[18px] py-3.5 text-[11px] uppercase tracking-wide font-bold text-[#1B2B4B]/50">
              Traditional hours
            </div>
            <div className="px-[18px] py-3.5 text-[11px] uppercase tracking-wide font-bold text-[#1B2B4B]/50">
              Digital Workforce
            </div>
          </div>
          {ROWS.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1.1fr_1fr_1fr] items-center ${
                i < ROWS.length - 1 ? 'border-b border-[#1B2B4B]/6' : ''
              }`}
            >
              <div className="px-[18px] py-3.5 text-[13.5px] font-bold text-[#1B2B4B]">
                {row.label}
              </div>
              <div className="px-[18px] py-3.5 text-[13.5px] text-[#1B2B4B]/75">
                {row.traditional}
              </div>
              <div className="relative px-[18px] py-3.5 text-[13.5px] font-semibold text-[#1B2B4B]">
                <span
                  className="absolute left-0 top-3 bottom-3 w-[3px] rounded-sm"
                  style={{ background: '#00C9A7' }}
                  aria-hidden="true"
                />
                {row.nivrelo}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm italic text-[#1B2B4B]/70 mt-6">
          &quot;Your people still make the calls. The workforce just makes sure nothing waits
          until Monday.&quot;
        </p>
      </div>
    </section>
  )
}
