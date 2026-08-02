// ── AGENT TYPES ──────────────────────────────────────────────────────────────
export type AgentTier = 1 | 2 | 3
export type AttireCode = 'formal' | 'smart' | 'creative'

export interface Agent {
  code:         string
  name:         string
  role:         string
  tier:         AgentTier
  what:         string
  attire:       AttireCode
  publicFacing: boolean
  portrait: {
    full:  string
    card:  string
    thumb: string
  }
}

// ── ASSESSMENT TYPES ─────────────────────────────────────────────────────────
// Bands describe AI maturity (score axis) — deliberately a different axis
// from TierLean (commercial fit). See src/lib/assessment.ts for scoring.
export type MaturityBand = 'Early Stage' | 'Building' | 'Advancing' | 'Optimised'
export type TierLean = 'Foundation' | 'Operational' | 'Full'

export interface AssessmentAnswers {
  q1_headcount:          '1-10' | '11-50' | '51-250' | '250+'
  q2_ai_maturity:        'not_using' | 'tried_didnt_stick' | 'structured' | 'fully_integrated'
  q3_manual_burden:      'under_10' | '10_25' | '25_50' | 'over_50'
  q4_sops:                'no' | 'some' | 'yes'
  q5_decision_clarity:   'single_owner' | 'small_leadership' | 'multiple_stakeholders' | 'no_clear_process'
  q6_functions_involved: 'one' | 'two_to_three' | 'four_plus'
  q7_pressure_area:      string
  q8_headache:           string
  q9_timeline:           'immediately' | 'this_quarter' | 'exploring'
  q10_spend:             'under_500' | '500_2000' | 'over_2000' | 'not_sure'
}

export interface AssessmentResult {
  score:              number
  band:               MaturityBand
  tierLean:           TierLean | null   // null when Q1/Q6/Q10 signals conflict
  observations:       string[]          // 2-3 personalised lines, Claude-generated
  savingsRangeLabel:  string            // qualitative/banded, no false precision
}

// ── DATABASE TYPES ────────────────────────────────────────────────────────────
export interface DbAssessment {
  id:               string
  created_at:       string
  answers:          AssessmentAnswers
  score:            number
  band:             MaturityBand
  tier_lean:        TierLean | null
  observations:     string[]
  savings_range:    string
  name:             string
  company:          string
  email:            string
  phone:            string | null
  consent:          boolean
  ip_hash:          string
}

export interface DbLead {
  id:             string
  created_at:     string
  email:          string
  name:           string | null
  company:        string | null
  phone:          string | null
  assessment_id:  string | null
  source:         string | null
  status:         string
}

export interface DbAuditBooking {
  id:                 string
  created_at:         string
  lead_id:            string
  stripe_payment_id:  string | null
  slot_datetime:      string | null
  status:             string
  session_notes:      Record<string, unknown> | null
  report_url:         string | null
}

export interface DbContract {
  id:                     string
  created_at:             string
  lead_id:                string
  tier:                   'foundation' | 'operational' | 'enterprise'
  stripe_subscription_id: string | null
  status:                 string
  signed_at:              string | null
  monthly_value_gbp:      number | null
}

export interface DbAgentLog {
  id:            string
  created_at:    string
  agent_code:    string
  task_type:     string | null
  input_tokens:  number | null
  output_tokens: number | null
  cost_gbp:      number | null
  session_id:    string | null
}

// ── NAV TYPES ─────────────────────────────────────────────────────────────────
export interface NavLink {
  label: string
  href:  string
}
