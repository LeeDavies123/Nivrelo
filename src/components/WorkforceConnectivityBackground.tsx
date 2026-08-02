import { publicAgents } from '@/lib/agents'
import { workforceEdges } from '@/lib/workforceContent'

/**
 * Decorative network diagram behind the /workforce card grid — visual proof
 * of the "one brain" copy above it, not a diagram meant to be read in
 * detail. Node positions approximate a 2-column grid reading order; exact
 * alignment with the real cards isn't the goal (Build Brief §1b: "loosely
 * match, not pixel-perfect").
 *
 * Pulse is a dashed-line offset animation (CSS-only, no JS render loop).
 * The site's existing global `prefers-reduced-motion: reduce` rule in
 * globals.css already zeroes all animation durations, so this gets the
 * static fallback for free.
 */
export function WorkforceConnectivityBackground() {
  const order = publicAgents.map(a => a.code)
  const columns = 2
  const rows = Math.ceil(order.length / columns)

  const positions = new Map<string, { x: number; y: number }>()
  order.forEach((code, i) => {
    const col = i % columns
    const row = Math.floor(i / columns)
    const x = columns === 2 ? (col === 0 ? 25 : 75) : 50
    const y = ((row + 0.5) / rows) * 100
    positions.set(code, { x, y })
  })

  const edges = workforceEdges.filter(
    e => positions.has(e.from) && positions.has(e.to)
  )

  // Deterministic (not random) selection so SSR output is stable — every
  // 6th edge pulses, staggered by index so 2-3 are active at once.
  const pulseDelays = ['0s', '0.9s', '1.8s']

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {edges.map((edge, i) => {
        const from = positions.get(edge.from)!
        const to = positions.get(edge.to)!
        const isPulsing = i % 6 === 0
        return (
          <line
            key={`${edge.from}-${edge.to}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="#00C9A7"
            strokeWidth={isPulsing ? 0.25 : 0.15}
            strokeOpacity={isPulsing ? 0.15 : 0.08}
            vectorEffect="non-scaling-stroke"
            className={isPulsing ? 'connectivity-edge-pulse' : undefined}
            style={isPulsing ? { animationDelay: pulseDelays[(i / 6) % pulseDelays.length] } : undefined}
          />
        )
      })}
    </svg>
  )
}
