'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface RoleNode {
  id: string
  role: string
  activity: string
  confidence: number
  x: number // percentage position within the container
  y: number
  icon: 'analysis' | 'architecture' | 'code' | 'quality' | 'growth' | 'support'
}

// Generic org roles — deliberately not Nivrelo's own named agents. This
// represents any client organisation being staffed by Digital Workers, not
// Nivrelo's internal team (see /workforce for that).
const nodes: RoleNode[] = [
  { id: 'ba', role: 'Business Analyst', activity: 'Reviewing requirements', confidence: 96, x: 12, y: 22, icon: 'analysis' },
  { id: 'arch', role: 'Solution Architect', activity: 'Designing the approach', confidence: 98, x: 40, y: 8, icon: 'architecture' },
  { id: 'dev', role: 'Developer', activity: 'Building the feature', confidence: 95, x: 68, y: 20, icon: 'code' },
  { id: 'qa', role: 'Tester', activity: 'Validating quality', confidence: 99, x: 86, y: 46, icon: 'quality' },
  { id: 'mkt', role: 'Marketing', activity: 'Preparing the launch', confidence: 97, x: 62, y: 70, icon: 'growth' },
  { id: 'sup', role: 'Customer Support', activity: 'Ready to assist', confidence: 98, x: 30, y: 80, icon: 'support' },
]

// The pipeline the task packet travels — mirrors the narrative in the
// brief: requirements arrive, flow through the team, land with support.
const pipeline = ['ba', 'arch', 'dev', 'qa', 'mkt', 'sup']
const pipelineNodes = pipeline.map(id => nodes.find(n => n.id === id)!)

function RoleIcon({ type }: { type: RoleNode['icon'] }) {
  const common = { fill: 'none', stroke: 'var(--accent)', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (type) {
    case 'analysis':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" {...common}>
          <rect x="4" y="13" width="4" height="7" />
          <rect x="10" y="8" width="4" height="12" />
          <rect x="16" y="4" width="4" height="16" />
        </svg>
      )
    case 'architecture':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" {...common}>
          <rect x="4" y="5" width="16" height="4" rx="1" />
          <rect x="4" y="10.5" width="16" height="4" rx="1" />
          <rect x="4" y="16" width="16" height="4" rx="1" />
        </svg>
      )
    case 'code':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" {...common}>
          <path d="M9 6l-6 6 6 6" />
          <path d="M15 6l6 6-6 6" />
        </svg>
      )
    case 'quality':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 12.5l2.5 2.5 4.5-5" />
        </svg>
      )
    case 'growth':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" {...common}>
          <path d="M4 18l5-5 4 4 7-8" />
          <path d="M14 9h6v6" />
        </svg>
      )
    case 'support':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" {...common}>
          <rect x="3.5" y="5" width="17" height="12" rx="4" />
          <path d="M9 21l2.5-4h1L15 21" />
        </svg>
      )
  }
}

export function DigitalWorkforceVisualization() {
  const shouldReduceMotion = useReducedMotion()

  // Piecewise-linear waypoints with an explicit "hold" at each node — built
  // by repeating each waypoint so the packet visibly arrives and pauses
  // before moving on, rather than gliding continuously through every card.
  const xKeyframes: string[] = []
  const yKeyframes: string[] = []
  const opacityKeyframes: number[] = []
  const times: number[] = []
  const holdFraction = 0.55 // fraction of each leg spent paused at the node
  const legCount = pipelineNodes.length - 1

  const legDuration = 1 / legCount
  const pauseDuration = legDuration * holdFraction // time spent resting at a node
  const travelDuration = legDuration - pauseDuration // time spent moving to the next node
  const fadeOutDuration = travelDuration / 2 // stays within the final leg's travel window

  pipelineNodes.forEach((node, i) => {
    const arriveT = i * legDuration
    const isLast = i === pipelineNodes.length - 1

    if (isLast) {
      // Travel into the last node stays fully opaque; the fade-out happens
      // afterwards while stationary, mirroring the fade-in at the first node.
      xKeyframes.push(`${node.x}%`)
      yKeyframes.push(`${node.y}%`)
      opacityKeyframes.push(1)
      times.push(arriveT - fadeOutDuration)

      xKeyframes.push(`${node.x}%`)
      yKeyframes.push(`${node.y}%`)
      opacityKeyframes.push(0)
      times.push(arriveT)
      return
    }

    xKeyframes.push(`${node.x}%`)
    yKeyframes.push(`${node.y}%`)
    opacityKeyframes.push(i === 0 ? 0 : 1)
    times.push(arriveT)

    const holdT = arriveT + pauseDuration
    xKeyframes.push(`${node.x}%`)
    yKeyframes.push(`${node.y}%`)
    opacityKeyframes.push(1)
    times.push(holdT)
  })

  return (
    <div
      className="relative w-full mx-auto"
      style={{ maxWidth: '760px', aspectRatio: '760 / 460' }}
      role="img"
      aria-label="Animated diagram of Digital Workers — Business Analyst, Solution Architect, Developer, Tester, Marketing and Customer Support — collaborating on a task as it moves through the team"
    >
      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {pipeline.slice(0, -1).map((id, i) => {
          const from = nodes.find(n => n.id === id)!
          const to = nodes.find(n => n.id === pipeline[i + 1])!
          return (
            <line
              key={id}
              x1={from.x} y1={from.y}
              x2={to.x} y2={to.y}
              stroke="var(--accent)"
              strokeWidth="0.25"
              strokeOpacity="0.28"
              vectorEffect="non-scaling-stroke"
            />
          )
        })}
      </svg>

      {/* Center caption — sits in the empty pocket at the middle of the ring of cards */}
      <motion.div
        className="absolute text-center pointer-events-none"
        style={{ left: '50%', top: '42%', transform: 'translate(-50%, -50%)', width: '190px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 1.3 }}
      >
        <div
          className="text-[13px] font-semibold tracking-tight leading-snug"
          style={{ color: 'var(--text-tertiary)' }}
        >
          Your Digital Workforce, in motion.
        </div>
      </motion.div>

      {/* Task packet travelling the pipeline */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: 'var(--accent)',
            boxShadow: '0 0 12px var(--accent-glow)',
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ left: xKeyframes[0], top: yKeyframes[0], opacity: 0 }}
          animate={{ left: xKeyframes, top: yKeyframes, opacity: opacityKeyframes }}
          transition={{ duration: 9, times, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
      )}

      {/* Role cards */}
      {nodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="absolute glass-panel px-3.5 py-3"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            translateX: '-50%',
            translateY: '-50%',
            width: '170px',
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={
            shouldReduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -5, 0] }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.4, delay: i * 0.08 }
              : {
                  opacity: { duration: 0.5, delay: 0.3 + i * 0.1 },
                  y: { duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
                }
          }
        >
          <div className="flex items-center justify-between mb-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}
            >
              <RoleIcon type={node.icon} />
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: 'var(--accent)', animation: shouldReduceMotion ? 'none' : 'pulse 2.4s ease-in-out infinite' }}
                aria-hidden="true"
              />
              <span className="text-[10px] font-medium" style={{ color: 'var(--text-tertiary)' }}>
                {node.confidence}%
              </span>
            </div>
          </div>
          <div className="text-[13px] font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>
            {node.role}
          </div>
          <div className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>
            {node.activity}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
