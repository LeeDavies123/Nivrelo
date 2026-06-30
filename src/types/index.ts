// ── AGENT TYPES ──────────────────────────────────────────────────────────────
export type AgentTier = 1 | 2 | 3
export type AttireCode = 'formal' | 'smart' | 'creative'

export interface Agent {
  code:    string
  name:    string
  role:    string
  tier:    AgentTier
  what:    string
  attire:  AttireCode
  portrait: {
    full:  string
    card:  string
    thumb: string
  }
}

// ── ASSESSMENT TYPES ─────────────────────────────────────────────────────────
export type MaturityTier = 'Foundation' | 'Developing' | 'Scaling' | 'Leading'

export interface AssessmentAnswers {
  q1_org_size:        string
  q2_sector:          string
  q3_admin_hours:     number
  q4_process_docs:    string
  q5_ai_maturity:     number
  q6_challenges:      string[]
  q7_payroll_band:    string
  q8_success_vision:  string
}

export interface AssessmentResult {
  score:              number
  tier:               MaturityTier
  time_saved_hrs:     number
  cost_saved_gbp:     number
  agent_recs:         string[]   // agent codes
  insight_text:       string
  top_opportunities:  string[]
}

// ── DATABASE TYPES ────────────────────────────────────────────────────────────
export interface DbAssessment {
  id:             string
  created_at:     string
  session_id:     string
  answers:        AssessmentAnswers
  score:          number | null
  tier:           MaturityTier | null
  time_saved_hrs: number | null
  cost_saved_gbp: number | null
  agent_recs:     string[] | null
  insight_text:   string | null
  email:          string | null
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
