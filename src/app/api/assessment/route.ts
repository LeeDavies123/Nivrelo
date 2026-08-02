import { NextRequest, NextResponse } from 'next/server'
import { createHash } from 'crypto'
import Anthropic from '@anthropic-ai/sdk'
import { createServiceClient } from '@/lib/supabase/server'
import { computeScore, scoreBand, tierLean, savingsRangeLabel, questions } from '@/lib/assessment'
import type { AssessmentAnswers, MaturityBand, TierLean } from '@/types'

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour
const RATE_LIMIT_MAX = 5

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { answers, name, company, email, phone, consent } = body

  // ── Validation ────────────────────────────────────────────────────────
  if (!answers || typeof answers !== 'object') {
    return NextResponse.json({ error: 'Missing answers' }, { status: 400 })
  }
  const answersRecord = answers as Record<string, unknown>
  for (const q of questions) {
    if (!answersRecord[q.key] || typeof answersRecord[q.key] !== 'string') {
      return NextResponse.json({ error: `Missing answer for ${q.key}` }, { status: 400 })
    }
  }
  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 })
  }
  if (typeof company !== 'string' || !company.trim()) {
    return NextResponse.json({ error: 'Company is required' }, { status: 400 })
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'A valid email is required' }, { status: 400 })
  }
  if (consent !== true) {
    return NextResponse.json({ error: 'Consent is required' }, { status: 400 })
  }

  const typedAnswers = answersRecord as unknown as AssessmentAnswers
  const supabase = createServiceClient()

  // ── Abuse protection ──────────────────────────────────────────────────
  // No Upstash/Redis in this stack — reuse the assessments table itself:
  // reject an IP with more than RATE_LIMIT_MAX submissions in the last
  // hour. Sufficient for launch volume; swap for a dedicated rate limiter
  // if abuse becomes real.
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const ipHash = createHash('sha256').update(ip).digest('hex')

  const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString()
  const { count, error: countError } = await supabase
    .from('assessments')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .gte('created_at', since)

  if (!countError && (count ?? 0) >= RATE_LIMIT_MAX) {
    return NextResponse.json({ error: 'Too many submissions. Try again later.' }, { status: 429 })
  }

  // ── Deterministic scoring — never trust a client-supplied score ────────
  const score = computeScore(typedAnswers)
  const band = scoreBand(score)
  const lean = tierLean(typedAnswers)
  const savings = savingsRangeLabel(band)

  // ── Claude-generated personalised observations, with a safe fallback ───
  let observations: string[]
  try {
    observations = await generateObservations(typedAnswers, band, lean)
  } catch {
    observations = fallbackObservations(typedAnswers)
  }

  // ── Persist ──────────────────────────────────────────────────────────
  const { data: assessmentRow, error: insertError } = await supabase
    .from('assessments')
    .insert({
      answers: typedAnswers,
      score,
      band,
      tier_lean: lean,
      observations,
      savings_range: savings,
      name,
      company,
      email,
      phone: phone ?? null,
      consent: true,
      ip_hash: ipHash,
    })
    .select('id')
    .single()

  if (insertError) {
    console.error('[api/assessment] assessments insert failed:', insertError.message)
    return NextResponse.json({ error: "Couldn't save your assessment. Try again." }, { status: 500 })
  }

  const { error: leadInsertError } = await supabase.from('leads').insert({
    email,
    name,
    company,
    phone: phone ?? null,
    assessment_id: assessmentRow?.id ?? null,
    source: 'free_assessment',
    status: 'new',
  })
  if (leadInsertError) {
    // Non-fatal — the assessment itself saved, so the visitor still gets
    // their report. Logged so a missing/misconfigured `leads` table
    // doesn't silently drop leads without anyone noticing.
    console.error('[api/assessment] leads insert failed:', leadInsertError.message)
  }

  return NextResponse.json({
    score,
    band,
    tierLean: lean,
    observations,
    savingsRangeLabel: savings,
  })
}

async function generateObservations(
  answers: AssessmentAnswers,
  band: MaturityBand,
  lean: TierLean | null
): Promise<string[]> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY not set')

  const anthropic = new Anthropic({ apiKey })

  // Haiku — this is short, templated report copy generation, not a task
  // that needs frontier reasoning. Matches Nivrelo's own usage-discipline
  // principle (Ulric's remit) of not over-spending on lightweight calls.
  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: `A prospective client just completed Nivrelo's AI Maturity Assessment. Based on their actual answers below, write exactly 2-3 short, specific observations (1-2 sentences each) that reference their real situation — not generic AI advice. Frame a low maturity score as opportunity, not a poor grade. If a tier lean is given, mention it only as a soft suggestion ("businesses like yours often start with...") — never a confident recommendation, since no human has reviewed their business yet.

Answers:
- Headcount: ${answers.q1_headcount}
- AI/automation maturity: ${answers.q2_ai_maturity}
- Manual work burden: ${answers.q3_manual_burden}
- Documented SOPs: ${answers.q4_sops}
- Decision-making clarity: ${answers.q5_decision_clarity}
- Functions that would be involved: ${answers.q6_functions_involved}
- Area under most pressure: ${answers.q7_pressure_area}
- Biggest operational headache (their own words): "${answers.q8_headache}"
- Timeline to act: ${answers.q9_timeline}
- Current monthly spend on tools: ${answers.q10_spend}

Maturity band: ${band}
Soft tier lean: ${lean ?? 'no clear lean — signals conflict, do not recommend a tier'}

Respond with ONLY a JSON array of 2-3 strings, no other text. Example: ["...", "...", "..."]`,
      },
    ],
  })

  const textBlock = message.content.find((b) => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') throw new Error('No text in Claude response')

  const parsed = JSON.parse(textBlock.text)
  if (!Array.isArray(parsed) || parsed.length < 2 || parsed.length > 3 || !parsed.every((s) => typeof s === 'string')) {
    throw new Error('Unexpected observation format')
  }
  return parsed
}

const BURDEN_LABEL: Record<AssessmentAnswers['q3_manual_burden'], string> = {
  under_10: 'under 10%',
  '10_25': '10-25%',
  '25_50': '25-50%',
  over_50: 'over 50%',
}

const PRESSURE_LABEL: Record<string, string> = {
  operations: 'operations and admin',
  finance: 'finance',
  marketing: 'marketing',
  customer_service: 'customer service',
  sales: 'sales',
  compliance: 'compliance and risk',
  something_else: 'the area you flagged',
}

// Deterministic fallback used only if the Claude call or JSON parsing
// fails — the assessment flow must never break even without a working
// API key or network access.
function fallbackObservations(answers: AssessmentAnswers): string[] {
  const obs: string[] = [
    `Your team is currently spending ${BURDEN_LABEL[answers.q3_manual_burden]} of the week on repetitive, manual work — that's usually the first place a Digital Workforce pays for itself.`,
  ]
  obs.push(
    answers.q4_sops === 'yes'
      ? 'You already have documented processes in most areas — that puts you ahead of most businesses when it comes to adopting AI safely.'
      : 'Documenting your core processes now would make any AI adoption faster and lower-risk later, whether or not you work with us.'
  )
  obs.push(
    `Right now, ${PRESSURE_LABEL[answers.q7_pressure_area] ?? 'the area you flagged'} looks like where the pressure is highest — that's usually where a first engagement should start.`
  )
  return obs
}
