'use client'

interface NivreloMarkProps {
  size?: number
  animated?: boolean
  className?: string
}

export function NivreloMark({ size = 32, animated = false, className = '' }: NivreloMarkProps) {
  const r = size / 2
  const outerR = r * 0.92
  const innerR = r * 0.60
  const nodeR = r * 0.22
  const satR = r * 0.10
  const spokeEnd = r * 0.46
  const spokeStart = r * 0.64

  // 6 satellite positions (0°, 60°, 120°, 180°, 240°, 300°)
  const satellites = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * 60 - 90) * (Math.PI / 180)
    return {
      cx: r + Math.cos(angle) * outerR,
      cy: r + Math.sin(angle) * outerR,
      spokeX1: r + Math.cos(angle) * spokeEnd,
      spokeY1: r + Math.sin(angle) * spokeEnd,
      spokeX2: r + Math.cos(angle) * spokeStart,
      spokeY2: r + Math.sin(angle) * spokeStart,
      color: i < 3 ? '#00D4FF' : '#9F67FF',
      opacity: i % 2 === 0 ? 0.8 : 0.6,
    }
  })

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ring-grad-${size}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
        <linearGradient id={`node-grad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="100%" stopColor="#9F67FF" />
        </linearGradient>
        <linearGradient id={`fill-grad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.07" />
        </linearGradient>
      </defs>

      {/* Outer ring */}
      <circle
        cx={r} cy={r} r={outerR}
        stroke={`url(#ring-grad-${size})`}
        strokeWidth={size * 0.062}
        fill="none"
      />

      {/* Inner translucent fill */}
      <circle cx={r} cy={r} r={innerR} fill={`url(#fill-grad-${size})`} />

      {/* Spokes */}
      {satellites.map((s, i) => (
        <line
          key={i}
          x1={s.spokeX1} y1={s.spokeY1}
          x2={s.spokeX2} y2={s.spokeY2}
          stroke={s.color}
          strokeWidth={size * 0.038}
          strokeLinecap="round"
          opacity={s.opacity}
        />
      ))}

      {/* Centre node */}
      <circle cx={r} cy={r} r={nodeR} fill={`url(#node-grad-${size})`} />

      {/* Satellite nodes */}
      {satellites.map((s, i) => (
        <circle
          key={i}
          cx={s.cx} cy={s.cy} r={satR}
          fill={s.color}
          opacity={i % 2 === 0 ? 0.85 : 0.7}
        />
      ))}

      {/* Animated ring on hover (only if animated) */}
      {animated && (
        <circle
          cx={r} cy={r} r={outerR}
          stroke={`url(#ring-grad-${size})`}
          strokeWidth={size * 0.05}
          fill="none"
          opacity={0.4}
          className="animate-spin-slow origin-center"
          strokeDasharray={`${outerR * 0.5} ${outerR * 0.5}`}
        />
      )}
    </svg>
  )
}
