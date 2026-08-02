/**
 * Fixed, full-viewport twinkling star backdrop, mounted once in layout.tsx
 * behind all page content. Pure CSS (no JS render loop) — six small groups
 * of dots, each with its own animation duration/delay so individual
 * clusters flare bright and fade independently, rather than the whole
 * field pulsing in unison. The site's existing sitewide
 * `prefers-reduced-motion: reduce` rule already zeroes all animation
 * durations, so this automatically becomes a static field for users who
 * request reduced motion — no extra handling needed here.
 *
 * Section backgrounds use --surface-0-veil / --surface-1-veil (slightly
 * transparent) rather than the fully opaque --surface-0 / --surface-1 so
 * this layer shows through instead of being fully hidden.
 */
export function StarField() {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="starfield-base" />
      <div className="starfield-flare starfield-flare-1" />
      <div className="starfield-flare starfield-flare-2" />
      <div className="starfield-flare starfield-flare-3" />
      <div className="starfield-flare starfield-flare-4" />
      <div className="starfield-flare starfield-flare-5" />
      <div className="starfield-flare starfield-flare-6" />
    </div>
  )
}
