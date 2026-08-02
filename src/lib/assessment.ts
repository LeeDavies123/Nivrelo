import type { AssessmentAnswers, MaturityBand, TierLean } from '@/types'

export interface QuestionOption {
  value: string
  label: string
}

export interface Question {
  key: keyof AssessmentAnswers
  prompt: string
  type: 'choice' | 'text'
  options?: QuestionOption[]
}

// Verbatim from Build Brief §Page 6 — pending Rachel/Felix/Sienna review,
// not yet tested with real users, but the drafted set to build against.
export const questions: Question[] = [
  {
    key: 'q1_headcount',
    prompt: 'How many people work in your organisation?',
    type: 'choice',
    options: [
      { value: '1-10', label: '1–10' },
      { value: '11-50', label: '11–50' },
      { value: '51-250', label: '51–250' },
      { value: '250+', label: '250+' },
    ],
  },
  {
    key: 'q2_ai_maturity',
    prompt: 'Which best describes where you are with AI and automation today?',
    type: 'choice',
    options: [
      { value: 'not_using', label: 'Not using it yet' },
      { value: 'tried_didnt_stick', label: 'Tried some tools but nothing stuck' },
      { value: 'structured', label: 'Some structured processes in place' },
      { value: 'fully_integrated', label: 'Fully integrated into how we work' },
    ],
  },
  {
    key: 'q3_manual_burden',
    prompt: "Roughly how much of your team's week goes to repetitive, manual work?",
    type: 'choice',
    options: [
      { value: 'under_10', label: 'Under 10%' },
      { value: '10_25', label: '10–25%' },
      { value: '25_50', label: '25–50%' },
      { value: 'over_50', label: 'Over 50%' },
    ],
  },
  {
    key: 'q4_sops',
    prompt: 'Do you have documented processes (SOPs) for your core work?',
    type: 'choice',
    options: [
      { value: 'no', label: 'No' },
      { value: 'some', label: 'Some areas' },
      { value: 'yes', label: 'Yes, most areas' },
    ],
  },
  {
    key: 'q5_decision_clarity',
    prompt: 'How do decisions get made and reviewed in your team today?',
    type: 'choice',
    options: [
      { value: 'single_owner', label: 'One clear owner, streamlined' },
      { value: 'small_leadership', label: 'Small leadership team' },
      { value: 'multiple_stakeholders', label: 'Multiple stakeholders, often slow' },
      { value: 'no_clear_process', label: 'No clear process' },
    ],
  },
  {
    key: 'q6_functions_involved',
    prompt: 'How many departments or functions would need to be involved if you brought in AI support?',
    type: 'choice',
    options: [
      { value: 'one', label: 'Just one' },
      { value: 'two_to_three', label: '2–3' },
      { value: 'four_plus', label: '4 or more' },
    ],
  },
  {
    key: 'q7_pressure_area',
    prompt: 'Which area is under the most pressure right now?',
    type: 'choice',
    options: [
      { value: 'operations', label: 'Operations/admin' },
      { value: 'finance', label: 'Finance' },
      { value: 'marketing', label: 'Marketing' },
      { value: 'customer_service', label: 'Customer service' },
      { value: 'sales', label: 'Sales' },
      { value: 'compliance', label: 'Compliance/risk' },
      { value: 'something_else', label: 'Something else' },
    ],
  },
  {
    key: 'q8_headache',
    prompt: "What's the single biggest operational headache you're dealing with right now?",
    type: 'text',
  },
  {
    key: 'q9_timeline',
    prompt: 'How soon are you looking to act on this?',
    type: 'choice',
    options: [
      { value: 'immediately', label: 'Immediately' },
      { value: 'this_quarter', label: 'Within the next quarter' },
      { value: 'exploring', label: 'Just exploring for now' },
    ],
  },
  {
    key: 'q10_spend',
    prompt: 'Roughly what do you currently spend per month on tools, software or automation?',
    type: 'choice',
    options: [
      { value: 'under_500', label: 'Under £500' },
      { value: '500_2000', label: '£500–£2,000' },
      { value: 'over_2000', label: 'Over £2,000' },
      { value: 'not_sure', label: 'Not sure' },
    ],
  },
]

// ── SCORING RUBRIC (Build Brief §Page 6, draft) ─────────────────────────────
const Q2_POINTS: Record<AssessmentAnswers['q2_ai_maturity'], number> = {
  not_using: 0,
  tried_didnt_stick: 10,
  structured: 25,
  fully_integrated: 40,
}
const Q4_POINTS: Record<AssessmentAnswers['q4_sops'], number> = {
  no: 0,
  some: 12,
  yes: 25,
}
const Q3_POINTS: Record<AssessmentAnswers['q3_manual_burden'], number> = {
  over_50: 0,
  '25_50': 7,
  '10_25': 14,
  under_10: 20,
}
const Q5_POINTS: Record<AssessmentAnswers['q5_decision_clarity'], number> = {
  no_clear_process: 0,
  multiple_stakeholders: 5,
  small_leadership: 10,
  single_owner: 15,
}

export function computeScore(answers: AssessmentAnswers): number {
  return (
    Q2_POINTS[answers.q2_ai_maturity] +
    Q4_POINTS[answers.q4_sops] +
    Q3_POINTS[answers.q3_manual_burden] +
    Q5_POINTS[answers.q5_decision_clarity]
  )
}

export function scoreBand(score: number): MaturityBand {
  if (score <= 25) return 'Early Stage'
  if (score <= 50) return 'Building'
  if (score <= 75) return 'Advancing'
  return 'Optimised'
}

// Copy deliberately frames a low score as "room for quick wins," not a
// failing grade — the maturity score and the tier lean below are separate
// axes; a small, low-maturity business isn't a bad-fit lead.
export const bandCopy: Record<MaturityBand, string> = {
  'Early Stage': "There's significant room for quick wins here — the biggest gains are usually the easiest ones to reach first.",
  'Building': "You've made a start. The next step is turning scattered wins into a repeatable system.",
  'Advancing': "You're ahead of most businesses at this stage — the opportunity now is depth, not a first step.",
  'Optimised': "The basics are already covered. From here it's about scale and squeezing more out of what's already working.",
}

const Q1_LEAN: Record<AssessmentAnswers['q1_headcount'], TierLean> = {
  '1-10': 'Foundation',
  '11-50': 'Operational',
  '51-250': 'Full',
  '250+': 'Full',
}
const Q6_LEAN: Record<AssessmentAnswers['q6_functions_involved'], TierLean> = {
  one: 'Foundation',
  two_to_three: 'Operational',
  four_plus: 'Full',
}
const Q10_LEAN: Record<AssessmentAnswers['q10_spend'], TierLean | null> = {
  under_500: 'Foundation',
  '500_2000': 'Operational',
  over_2000: 'Full',
  not_sure: null,
}

/**
 * Majority signal across Q1/Q6/Q10. Returns null when signals genuinely
 * conflict (e.g. small headcount but high spend) — the report should
 * soften to "businesses like yours often start with X" rather than a
 * confident recommendation when that happens, per the brief.
 */
export function tierLean(answers: AssessmentAnswers): TierLean | null {
  const signals = [Q1_LEAN[answers.q1_headcount], Q6_LEAN[answers.q6_functions_involved], Q10_LEAN[answers.q10_spend]]
    .filter((s): s is TierLean => s !== null)

  const counts: Record<TierLean, number> = { Foundation: 0, Operational: 0, Full: 0 }
  signals.forEach(s => { counts[s]++ })

  const max = Math.max(counts.Foundation, counts.Operational, counts.Full)
  const winners = (Object.keys(counts) as TierLean[]).filter(t => counts[t] === max)

  return winners.length === 1 && max >= 2 ? winners[0] : null
}

export function savingsRangeLabel(band: MaturityBand): string {
  switch (band) {
    case 'Early Stage': return 'Typically the largest opportunity range — often 15-25% of a team\'s week in repetitive work'
    case 'Building': return 'A meaningful chunk of time still recoverable — typically 10-20% of a team\'s week'
    case 'Advancing': return 'Smaller but real gains remaining — typically 5-15% of a team\'s week'
    case 'Optimised': return 'Marginal gains from here — usually under 10% of a team\'s week, concentrated in a few processes'
  }
}
