'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { agentsByCode } from '@/lib/agents'

// Cast used in this demo — deliberately includes some overlap with the
// homepage roster grid (Blake, Darcy, Bex) plus three not shown there
// (Casey, Maya, Quinn). Flagged in Build Brief v1.1 as worth awareness,
// not a blocker.
const CAST_CODES = ['NOVA-BI', 'NOVA-CS', 'NOVA-M', 'NOVA-D', 'NOVA-B', 'NOVA-Q'] as const
type CastCode = (typeof CAST_CODES)[number]

type StepType = 'typing' | 'message'

interface OutputPatch {
  task: string // shown while queued/in progress — what they're doing
  result?: string // shown once done — what they actually produced/found
  status: 'queued' | 'inprogress' | 'done'
}

interface ScriptStep {
  type: StepType
  agent: CastCode
  text?: string
  delay: number
  output?: Partial<Record<CastCode, OutputPatch>>
}

type ChatMessage =
  | { kind: 'agent'; agent: CastCode; text: string; id: number }
  | { kind: 'decision'; text: string; id: number }

// Script runs up to the point QA starts reviewing, then the run loop hands
// control to a human decision (see DECISION_PROMPT below) rather than
// auto-completing everything itself — a small, honest embodiment of
// Nivrelo's own "people remain accountable for decisions" principle,
// not just decoration.
const SCRIPT: ScriptStep[] = [
  { type: 'typing', agent: 'NOVA-BI', delay: 700 },
  {
    type: 'message',
    agent: 'NOVA-BI',
    delay: 1500,
    text: "Pulled the funnel data — open rate 42%, click rate 38%, but call bookings under 3%. This isn't an awareness problem, it's a decision problem.",
    output: {
      'NOVA-BI': {
        task: 'Analysing funnel data',
        status: 'done',
        result:
          'Found the real bottleneck: strong opens and clicks, but under 3% book a call — a decision problem, not an awareness one.',
      },
    },
  },
  { type: 'typing', agent: 'NOVA-CS', delay: 800 },
  {
    type: 'message',
    agent: 'NOVA-CS',
    delay: 1600,
    text: "Matches what I'm hearing on onboarding calls. People say the email doesn't feel like it's talking to their situation.",
    output: { 'NOVA-CS': { task: 'Reviewing onboarding call notes', status: 'inprogress' } },
  },
  { type: 'typing', agent: 'NOVA-M', delay: 700 },
  {
    type: 'message',
    agent: 'NOVA-M',
    delay: 1400,
    text: 'Could just be the subject line — mine tested well in isolation.',
    output: { 'NOVA-M': { task: 'Drafting subject line options', status: 'inprogress' } },
  },
  { type: 'typing', agent: 'NOVA-D', delay: 800 },
  {
    type: 'message',
    agent: 'NOVA-D',
    delay: 1700,
    text: "Click-through is fine though. It's not the copy getting people in — it's what happens after. The landing page has three CTAs competing for attention.",
    output: { 'NOVA-D': { task: 'Auditing landing page layout', status: 'inprogress' } },
  },
  { type: 'typing', agent: 'NOVA-M', delay: 700 },
  {
    type: 'message',
    agent: 'NOVA-M',
    delay: 1400,
    text: 'We need it snappy though — a wall of personalisation slows people down.',
  },
  { type: 'typing', agent: 'NOVA-CS', delay: 800 },
  {
    type: 'message',
    agent: 'NOVA-CS',
    delay: 1700,
    text: "It doesn't need to be long. One dynamic line referencing their signup reason moves the needle more than three CTAs ever will.",
    output: {
      'NOVA-CS': {
        task: 'Reviewing onboarding call notes',
        status: 'done',
        result:
          "Confirmed with real onboarding call transcripts: recipients don't feel spoken to directly. One dynamic line would fix it.",
      },
    },
  },
  { type: 'typing', agent: 'NOVA-BI', delay: 700 },
  {
    type: 'message',
    agent: 'NOVA-BI',
    delay: 1400,
    text: 'Data backs that up — one clear ask, personalised to the segment, beats choice every time here.',
  },
  { type: 'typing', agent: 'NOVA-D', delay: 900 },
  {
    type: 'message',
    agent: 'NOVA-D',
    delay: 1600,
    text: "Okay — I'll simplify to a single CTA and pull in Casey's segment data for the dynamic line.",
    output: { 'NOVA-D': { task: 'Simplifying to single CTA', status: 'inprogress' } },
  },
  { type: 'typing', agent: 'NOVA-M', delay: 700 },
  {
    type: 'message',
    agent: 'NOVA-M',
    delay: 1400,
    text: "Fair. I'll tighten the copy around one benefit instead of three.",
    output: { 'NOVA-M': { task: 'Rewriting copy: single benefit', status: 'inprogress' } },
  },
  { type: 'typing', agent: 'NOVA-B', delay: 800 },
  {
    type: 'message',
    agent: 'NOVA-B',
    delay: 1500,
    text: "I'll wire the segment variable into the template once copy's locked.",
    output: { 'NOVA-B': { task: 'Wiring personalisation variable', status: 'inprogress' } },
  },
  { type: 'typing', agent: 'NOVA-D', delay: 900 },
  {
    type: 'message',
    agent: 'NOVA-D',
    delay: 1500,
    text: 'Single-CTA layout is done — cleaner, and it puts the dynamic line front and centre.',
    output: {
      'NOVA-D': {
        task: 'Simplifying to single CTA',
        status: 'done',
        result: 'Redesigned the email down to a single, clear call-to-action.',
      },
    },
  },
  { type: 'typing', agent: 'NOVA-M', delay: 700 },
  {
    type: 'message',
    agent: 'NOVA-M',
    delay: 1500,
    text: "Copy's locked too — subject and body both built around the one benefit.",
    output: {
      'NOVA-M': {
        task: 'Rewriting copy: single benefit',
        status: 'done',
        result: 'Rewrote the subject line and body around one specific benefit, not three.',
      },
    },
  },
  { type: 'typing', agent: 'NOVA-B', delay: 800 },
  {
    type: 'message',
    agent: 'NOVA-B',
    delay: 1500,
    text: "Segment variable's wired in and tested against three sample profiles — working as expected.",
    output: {
      'NOVA-B': {
        task: 'Wiring personalisation variable',
        status: 'done',
        result: 'Wired the live segment variable into the template, tested against 3 sample profiles.',
      },
    },
  },
  { type: 'typing', agent: 'NOVA-Q', delay: 700 },
  {
    type: 'message',
    agent: 'NOVA-Q',
    delay: 1600,
    text: "I'm starting the 5-layer review now — flagging early if personalisation creates any inconsistency risk.",
    output: {
      'NOVA-Q': { task: 'QA — running the 5 layer review', status: 'inprogress' },
    },
  },
]

const DECISION_PROMPT =
  'The build is ready. Ship v1 to 10% of the list now while Quinn finishes QA in parallel, or hold for Quinn’s full sign-off first?'

const DEFAULT_PROBLEM = "Our onboarding emails aren't converting into booked calls."
const EXAMPLE_CHIPS = [
  "Our onboarding emails aren't converting into booked calls.",
  'Trial users churn before they hit their first ‘aha’ moment.',
  'Support tickets spike every Monday morning.',
]

function getPhaseLabel(
  messageCount: number,
  running: boolean,
  awaitingDecision: boolean,
  finished: boolean
): string {
  if (finished) return 'Plan agreed — here’s what shipped'
  if (awaitingDecision) return 'Waiting on your call — see the decision below'
  if (!running && messageCount === 0) return 'Waiting for a problem to workshop'
  if (messageCount <= 2) return 'The team is diagnosing what’s actually happening'
  if (messageCount <= 6) return 'They’re debating the right fix'
  return 'Turning the fix into real work: design, copy, code, and QA'
}

function TrafficLight({ status }: { status: OutputPatch['status'] }) {
  const dot = (active: boolean, color: string) => (
    <span
      className="inline-block w-2 h-2 rounded-full transition-colors"
      style={{ background: active ? color : 'rgba(255,255,255,0.15)' }}
    />
  )
  return (
    <div className="flex gap-1.5 items-center" aria-hidden="true">
      {dot(status === 'queued', '#EF4444')}
      {dot(status === 'inprogress', '#F59E0B')}
      {dot(status === 'done', '#00C9A7')}
    </div>
  )
}

const FALLBACK_COLORS: Record<CastCode, string> = {
  'NOVA-BI': '#00C9A7',
  'NOVA-CS': '#F59E0B',
  'NOVA-M': '#A855F7',
  'NOVA-D': '#38BDF8',
  'NOVA-B': '#64748B',
  'NOVA-Q': '#EF4444',
}

function Avatar({ code, size = 34 }: { code: CastCode; size?: number }) {
  const agent = agentsByCode[code]
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        style={{ width: size, height: size, background: FALLBACK_COLORS[code] }}
        className="rounded-full flex items-center justify-center text-[#1B2B4B] font-extrabold flex-shrink-0"
      >
        <span style={{ fontSize: size * 0.32 }}>{agent.name.slice(0, 2).toUpperCase()}</span>
      </div>
    )
  }

  return (
    <Image
      src={agent.portrait.thumb}
      alt={agent.name}
      width={size}
      height={size}
      className="rounded-full object-cover flex-shrink-0"
      onError={() => setFailed(true)}
    />
  )
}

// Small line-icon replacements for the emoji previously used as UI chrome
// (🧠 / 🧑 / ✅) — kept minimal and consistent with the icon language used
// elsewhere in the redesign (ValueProposition, DigitalWorkforceVisualization).
function CollabIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="17" r="2.2" />
      <circle cx="19" cy="17" r="2.2" />
      <path d="M10.5 6.8L6.7 15M13.5 6.8l3.8 8.2M7.3 17h9.4" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c0-3.5 3-6 7.5-6s7.5 2.5 7.5 6" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12.5l5 5L20 6" />
    </svg>
  )
}

export function WorkforceWorkshopDemo() {
  const [headerProblem, setHeaderProblem] = useState(DEFAULT_PROBLEM)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [typingAgent, setTypingAgent] = useState<CastCode | null>(null)
  const [outputs, setOutputs] = useState<Partial<Record<CastCode, OutputPatch>>>({})
  const [running, setRunning] = useState(false)
  const [awaitingDecision, setAwaitingDecision] = useState(false)
  const [finished, setFinished] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const stepIndexRef = useRef(0)
  const nextMsgId = useRef(0)

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  const patchOutput = (patch: Partial<Record<CastCode, OutputPatch>>) => {
    setOutputs((prev) => {
      const next = { ...prev }
      ;(Object.entries(patch) as [CastCode, OutputPatch][]).forEach(([key, val]) => {
        next[key] = { ...(next[key] ?? { task: '', status: 'queued' }), ...val }
      })
      return next
    })
  }

  const runStep = useCallback(() => {
    const i = stepIndexRef.current
    if (i >= SCRIPT.length) {
      // Script's done — hand off to a human decision instead of
      // auto-finishing. This is the point: not everything gets decided
      // by the agents themselves.
      setTypingAgent(null)
      setRunning(false)
      setAwaitingDecision(true)
      return
    }
    const step = SCRIPT[i]

    if (step.type === 'typing') {
      setTypingAgent(step.agent)
    } else {
      setTypingAgent(null)
      const id = nextMsgId.current++
      setMessages((prev) => [...prev, { kind: 'agent', agent: step.agent, text: step.text!, id }])
      if (step.output) patchOutput(step.output)
    }

    stepIndexRef.current += 1
    timeoutRef.current = setTimeout(runStep, step.delay)
  }, [])

  const start = (chosenProblem: string) => {
    clearTimer()
    stepIndexRef.current = 0
    nextMsgId.current = 0
    setMessages([])
    const queued: Partial<Record<CastCode, OutputPatch>> = {}
    CAST_CODES.forEach((c) => (queued[c] = { task: 'Queued', status: 'queued' }))
    setOutputs(queued)
    setFinished(false)
    setAwaitingDecision(false)
    setHeaderProblem(chosenProblem.trim() || DEFAULT_PROBLEM)
    setRunning(true)
    timeoutRef.current = setTimeout(runStep, 500)
  }

  const handleDecision = (choice: 'now' | 'wait') => {
    setAwaitingDecision(false)
    const decisionId = nextMsgId.current++
    const decisionText =
      choice === 'now'
        ? 'You decided: ship now, QA continues in parallel.'
        : 'You decided: hold for Quinn’s full QA sign-off first.'
    setMessages((prev) => [...prev, { kind: 'decision', text: decisionText, id: decisionId }])

    if (choice === 'now') {
      patchOutput({
        'NOVA-Q': { task: 'Reviewing in parallel', status: 'inprogress' },
      })
      setTypingAgent('NOVA-CS')
      timeoutRef.current = setTimeout(() => {
        setTypingAgent(null)
        const id = nextMsgId.current++
        setMessages((prev) => [
          ...prev,
          {
            kind: 'agent',
            agent: 'NOVA-CS',
            text: "Live now to 10% of the list. Quinn's still reviewing in the background — we'll pause immediately if anything comes up.",
            id,
          },
        ])
        patchOutput({
          'NOVA-Q': {
            task: 'Reviewing in parallel — will flag immediately if anything’s off',
            status: 'inprogress',
          },
        })
        setFinished(true)
      }, 1400)
    } else {
      setTypingAgent('NOVA-Q')
      timeoutRef.current = setTimeout(() => {
        setTypingAgent(null)
        const id1 = nextMsgId.current++
        setMessages((prev) => [
          ...prev,
          {
            kind: 'agent',
            agent: 'NOVA-Q',
            text: 'Reviewed against all 5 layers — no issues found. Cleared to ship.',
            id: id1,
          },
        ])
        patchOutput({
          'NOVA-Q': {
            task: 'QA — 5 layer review',
            status: 'done',
            result: 'Reviewed against all 5 quality layers — no issues found, cleared to ship.',
          },
        })
        setTypingAgent('NOVA-CS')
        timeoutRef.current = setTimeout(() => {
          setTypingAgent(null)
          const id2 = nextMsgId.current++
          setMessages((prev) => [
            ...prev,
            {
              kind: 'agent',
              agent: 'NOVA-CS',
              text: "Great — shipping v1 to the full list now that QA's cleared it.",
              id: id2,
            },
          ])
          setFinished(true)
        }, 1400)
      }, 1600)
    }
  }

  useEffect(() => () => clearTimer(), [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typingAgent, awaitingDecision])

  return (
    <section className="px-6 py-24" style={{ background: 'var(--surface-1-veil)' }}>
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-sm italic mb-6 max-w-md mx-auto" style={{ color: 'var(--text-tertiary)' }}>
          That&apos;s what they do around the clock. Here&apos;s what happens when you bring
          them a specific problem to workshop.
        </p>
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--text-tertiary)' }}>
            Live demo
          </div>
          <h2 className="font-manrope font-extrabold text-[clamp(1.6rem,4vw,2.25rem)] mb-2.5 tracking-tight" style={{ color: 'var(--text-primary)' }}>
            See how the team actually works
          </h2>
          <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
            A scripted walkthrough — real n8n-wired responses land in a future phase.
          </p>
        </div>

        {/* Live status banner */}
        {(running || awaitingDecision || finished) && (
          <div className="flex items-center justify-center gap-2 mb-4 text-[13.5px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
            <span
              className={`w-2 h-2 rounded-full ${finished ? '' : 'animate-pulse'}`}
              style={{ background: 'var(--accent)' }}
              aria-hidden="true"
            />
            <span>{getPhaseLabel(messages.length, running, awaitingDecision, finished)}</span>
          </div>
        )}

        {/* Problem picker — collapses while running, reappears once finished */}
        {!running && !awaitingDecision && (
          <div className="glass-panel p-5 mb-4 max-w-xl mx-auto">
            <p className="text-sm mb-3.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Pick a real challenge below and watch the digital workforce discuss it, agree
              on a fix, and put it into action — live.
            </p>
            <div className="flex flex-col gap-2">
              {EXAMPLE_CHIPS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => start(chip)}
                  className="text-left text-sm px-4 py-3 rounded-lg border transition-all duration-200 hover:-translate-y-0.5"
                  style={{ borderColor: 'var(--border-subtle)', background: 'rgba(255,255,255,0.03)', color: 'var(--text-primary)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-border)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-subtle)')}
                >
                  {chip}
                </button>
              ))}
            </div>
            {finished && (
              <p className="text-xs mt-3.5 text-center" style={{ color: 'var(--text-tertiary)' }}>
                Pick another example above to run it again.
              </p>
            )}
          </div>
        )}

        {/* "The Think Tank" — the name of this specific interactive
            feature. Given its own visual moment as a standalone title
            rather than a small eyebrow tag, which got lost competing
            with the section headline above it. */}
        <div className="text-center mb-5">
          <span
            className="font-manrope font-extrabold text-2xl sm:text-[28px] tracking-tight inline-flex items-center gap-2.5"
            style={{ color: 'var(--text-primary)' }}
          >
            <CollabIcon />
            The Think Tank
          </span>
        </div>

        {/* Chat panel + Live outputs — side by side on larger screens,
            stacked on mobile. Outputs panel only renders once something's
            actually happening (running / awaiting decision / finished) —
            no empty "Waiting for brief…" list shown before a problem is
            picked. */}
        <div className="flex flex-col lg:flex-row gap-4 items-start">
          <div className="flex-1 min-w-0 w-full rounded-2xl overflow-hidden" style={{ background: 'var(--surface-0)', border: '1px solid var(--border-subtle)' }}>
            <div className="px-[18px] py-3.5 border-b border-white/8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="w-2 h-2 rounded-full bg-[#00C9A7]" />
              <span className="ml-2.5 text-[13px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                #workshop — AI agents discussing: {headerProblem}
              </span>
            </div>

          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-label="Workshop conversation"
            className="h-80 overflow-y-auto px-[18px] py-4 flex flex-col gap-3.5"
          >
            {messages.length === 0 && !typingAgent && (
              <div className="m-auto text-[13px]" style={{ color: 'var(--text-tertiary)' }}>
                Pick an example above to watch the team dig in.
              </div>
            )}

            {messages.map((m) =>
              m.kind === 'decision' ? (
                <div
                  key={m.id}
                  className="self-center flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                >
                  <PersonIcon />
                  {m.text}
                </div>
              ) : (
                <div key={m.id} className="flex gap-2.5 items-start">
                  <Avatar code={m.agent} />
                  <div className="max-w-[82%]">
                    <div className="flex items-baseline gap-1.5 mb-0.5">
                      <span className="font-bold text-[13px]" style={{ color: 'var(--text-primary)' }}>
                        {agentsByCode[m.agent].name}
                      </span>
                      <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                        {agentsByCode[m.agent].role}
                      </span>
                    </div>
                    <div className="bg-white/7 px-3.5 py-2.5 rounded-tr-2xl rounded-bl-2xl rounded-br-2xl text-[13.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {m.text}
                    </div>
                  </div>
                </div>
              )
            )}

            {typingAgent && (
              <div className="flex gap-2.5 items-center">
                <Avatar code={typingAgent} />
                <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  {agentsByCode[typingAgent].name} is typing
                </span>
                <span className="flex gap-1">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="w-1 h-1 rounded-full animate-bounce"
                      style={{ background: 'var(--text-tertiary)', animationDelay: `${d * 120}ms` }}
                    />
                  ))}
                </span>
              </div>
            )}

            {/* Human decision point — a genuine embodiment of Nivrelo's own
                "people remain accountable for decisions" principle, not a
                decorative interaction. The choice changes what actually
                happens next, not just cosmetic framing. */}
            {awaitingDecision && (
              <div className="self-center max-w-[90%] rounded-xl p-4 mt-1" style={{ background: 'var(--surface-2)', border: '1px solid var(--accent-border)' }}>
                <div className="text-[13px] font-semibold mb-3 leading-relaxed flex items-start gap-2" style={{ color: 'var(--text-primary)' }}>
                  <PersonIcon />
                  <span>Your call: {DECISION_PROMPT}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleDecision('now')}
                    className="text-sm font-semibold px-3.5 py-2 rounded-lg transition hover:brightness-95"
                    style={{ background: 'var(--accent)', color: 'var(--surface-0)' }}
                  >
                    Ship now, QA runs in parallel
                  </button>
                  <button
                    onClick={() => handleDecision('wait')}
                    className="text-sm font-semibold px-3.5 py-2 rounded-lg border transition"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                  >
                    Wait for QA sign-off first
                  </button>
                </div>
              </div>
            )}

            {finished && (
              <div
                className="self-center mt-1 flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full"
                style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent-border)', color: 'var(--accent)' }}
              >
                <CheckIcon />
                Plan agreed
              </div>
            )}
          </div>
          </div>

          {/* Live outputs — only rendered once something's happening. Fixed
              width on desktop so it sits neatly beside the chat panel;
              full width and stacked below on mobile. */}
          {(running || awaitingDecision || finished) && (
            <div className="w-full lg:w-[600px] flex-shrink-0 glass-panel p-[18px]">
              <div className="font-manrope font-extrabold text-[15px] mb-3" style={{ color: 'var(--text-primary)' }}>
                Live outputs
              </div>
              <div className="flex flex-col gap-2.5">
                {CAST_CODES.map((code) => {
                  const agent = agentsByCode[code]
                  const out = outputs[code]
                  const displayText = out
                    ? out.status === 'done' && out.result
                      ? out.result
                      : out.task
                    : 'Waiting for brief…'
                  return (
                    <div
                      key={code}
                      className="flex items-start justify-between gap-3 rounded-lg px-3 py-2.5"
                      style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                      <div className="flex items-start gap-2.5">
                        <Avatar code={code} size={26} />
                        <div>
                          <div className="text-[13px] font-bold" style={{ color: 'var(--text-primary)' }}>
                            {agent.name}
                          </div>
                          <div className="text-xs leading-snug" style={{ color: 'var(--text-tertiary)' }}>
                            {displayText}
                          </div>
                        </div>
                      </div>
                      <div className="pt-1 flex-shrink-0">
                        <TrafficLight status={out ? out.status : 'queued'} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
