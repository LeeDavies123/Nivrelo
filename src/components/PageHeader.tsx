interface PageHeaderProps {
  eyebrow: string
  title: string
  subhead?: string
  maxWidth?: string
}

/**
 * Shared centered eyebrow + h1 + subhead pattern, hand-rolled before this
 * on every page (constitution, workforce, homepage sections). Extracted so
 * the 6 new Phase 3 pages don't each reinvent it.
 */
export function PageHeader({ eyebrow, title, subhead, maxWidth = 'max-w-xl' }: PageHeaderProps) {
  return (
    <div className={`text-center mx-auto mb-14 ${maxWidth}`}>
      <div className="font-manrope text-[#00C9A7] text-xs font-bold tracking-widest uppercase mb-3.5">
        {eyebrow}
      </div>
      <h1 className="font-manrope font-extrabold text-white text-[clamp(1.8rem,4.5vw,2.75rem)] mb-3 tracking-tight leading-[1.1]">
        {title}
      </h1>
      {subhead && (
        <p className="text-white/60 text-[15px] leading-relaxed">{subhead}</p>
      )}
    </div>
  )
}
