'use client'

import { useState, useEffect, useRef } from 'react'
import { animate } from 'framer-motion'
import Link from 'next/link'
import { questions, computeScore, scoreBand, bandCopy } from '@/lib/assessment'
import type { AssessmentAnswers, AssessmentResult } from '@/types'

type Step = 'landing' | 'questions' | 'score' | 'lead' | 'report'

interface LeadForm {
  name: string
  company: string
  email: string
  phone: string
  consent: boolean
}

const emptyLead: LeadForm = { name: '', company: '', email: '', phone: '', consent: false }

export function AssessmentFlow() {
  const [step, setStep] = useState<Step>('landing')
  const [qIndex, setQIndex] = useState(0)
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>({})
  const [textDraft, setTextDraft] = useState('')
  const [displayScore, setDisplayScore] = useState(0)
  const [lead, setLead] = useState<LeadForm>(emptyLead)
  const [leadErrors, setLeadErrors] = useState<Partial<Record<keyof LeadForm, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [report, setReport] = useState<AssessmentResult | null>(null)
  const scoreRef = useRef(0)

  const currentQuestion = questions[qIndex]
  const progress = Math.round(((qIndex + 1) / questions.length) * 100)

  function answerChoice(value: string) {
    const updated = { ...answers, [currentQuestion.key]: value } as Partial<AssessmentAnswers>
    setAnswers(updated)
    advance(updated)
  }

  function answerText() {
    const updated = { ...answers, [currentQuestion.key]: textDraft } as Partial<AssessmentAnswers>
    setAnswers(updated)
    advance(updated)
  }

  function advance(updated: Partial<AssessmentAnswers>) {
    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1)
      setTextDraft('')
    } else {
      const full = updated as AssessmentAnswers
      const score = computeScore(full)
      scoreRef.current = score
      setStep('score')
    }
  }

  function goBack() {
    if (qIndex > 0) {
      setTextDraft('')
      setQIndex(qIndex - 1)
    }
  }

  useEffect(() => {
    if (step !== 'score') return
    const controls = animate(0, scoreRef.current, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplayScore(Math.round(v)),
    })
    return () => controls.stop()
  }, [step])

  function validateLead(): boolean {
    const errors: Partial<Record<keyof LeadForm, string>> = {}
    if (!lead.name.trim()) errors.name = 'Enter your name'
    if (!lead.company.trim()) errors.company = 'Enter your company name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.email = 'Enter a valid email'
    if (!lead.consent) errors.consent = 'Consent is required to see your results'
    setLeadErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function submitLead() {
    if (!validateLead()) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers,
          name: lead.name,
          company: lead.company,
          email: lead.email,
          phone: lead.phone || null,
          consent: lead.consent,
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(body?.error ?? "Couldn't submit your assessment. Try again.")
      }
      const result: AssessmentResult = await res.json()
      setReport(result)
      setStep('report')
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Couldn't submit your assessment. Try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const band = scoreBand(scoreRef.current)

  return (
    <div className="max-w-xl mx-auto">
      {step === 'landing' && (
        <div className="text-center">
          <h1 className="font-manrope font-extrabold text-white text-[clamp(2rem,5vw,2.75rem)] mb-4 tracking-tight leading-[1.1]">
            Your free AI Maturity Assessment
          </h1>
          <p className="text-white/65 text-[15px] leading-relaxed mb-8">
            5 minutes. 10 questions. Instant results.
          </p>
          <button
            onClick={() => setStep('questions')}
            className="bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-[26px] py-3.5 rounded-xl hover:brightness-95 transition"
          >
            Start
          </button>
        </div>
      )}

      {step === 'questions' && (
        <div>
          <div className="mb-8">
            <div className="flex justify-between text-white/45 text-[11px] font-semibold uppercase tracking-wide mb-2">
              <span>Question {qIndex + 1} of {questions.length}</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#00C9A7] transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <h2 className="font-manrope font-bold text-white text-xl mb-6 leading-snug">
            {currentQuestion.prompt}
          </h2>

          {currentQuestion.type === 'choice' ? (
            <div className="flex flex-col gap-3">
              {currentQuestion.options!.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => answerChoice(opt.value)}
                  className="text-left bg-white/5 border border-white/10 hover:border-[#00C9A7] rounded-xl px-5 py-3.5 text-white/85 text-[14.5px] transition-colors"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <div>
              <textarea
                value={textDraft}
                onChange={(e) => setTextDraft(e.target.value)}
                rows={4}
                placeholder="Type your answer here"
                className="w-full bg-white/5 border border-white/10 focus:border-[#00C9A7] rounded-xl px-4 py-3 text-white text-[14.5px] outline-none transition-colors resize-none"
              />
              <button
                onClick={answerText}
                disabled={!textDraft.trim()}
                className="mt-4 bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-6 py-3 rounded-xl hover:brightness-95 transition disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}

          {qIndex > 0 && (
            <button
              onClick={goBack}
              className="mt-6 text-white/45 text-[13px] font-semibold hover:text-white/70 transition"
            >
              ← Back
            </button>
          )}
        </div>
      )}

      {step === 'score' && (
        <div className="text-center">
          <div className="text-[#00C9A7] text-xs font-bold uppercase tracking-widest mb-4">
            Your AI Maturity Score
          </div>
          <div className="font-manrope font-extrabold text-white text-[5.5rem] leading-none mb-2 tabular-nums">
            {displayScore}
          </div>
          <div className="text-white text-lg font-bold mb-1">{band}</div>
          <p className="text-white/45 text-[11.5px] mb-6">
            Calculated automatically from your answers.
          </p>
          <p className="text-white/65 text-[14.5px] leading-relaxed mb-10 max-w-md mx-auto">
            {bandCopy[band]}
          </p>
          <button
            onClick={() => setStep('lead')}
            className="bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-[26px] py-3.5 rounded-xl hover:brightness-95 transition"
          >
            See your full results
          </button>
        </div>
      )}

      {step === 'lead' && (
        <div>
          <h2 className="font-manrope font-bold text-white text-xl mb-2 text-center">
            Enter your details to see your full results
          </h2>
          <p className="text-white/55 text-[13.5px] text-center mb-8">
            We&apos;ll show your personalised observations and a benchmark straight after this.
          </p>

          <div className="flex flex-col gap-4">
            <div>
              <input
                value={lead.name}
                onChange={(e) => setLead({ ...lead, name: e.target.value })}
                placeholder="Full name"
                className="w-full bg-white/5 border border-white/10 focus:border-[#00C9A7] rounded-xl px-4 py-3 text-white text-[14.5px] outline-none transition-colors"
              />
              {leadErrors.name && <p className="text-[#F59E0B] text-xs mt-1">{leadErrors.name}</p>}
            </div>
            <div>
              <input
                value={lead.company}
                onChange={(e) => setLead({ ...lead, company: e.target.value })}
                placeholder="Company name"
                className="w-full bg-white/5 border border-white/10 focus:border-[#00C9A7] rounded-xl px-4 py-3 text-white text-[14.5px] outline-none transition-colors"
              />
              {leadErrors.company && <p className="text-[#F59E0B] text-xs mt-1">{leadErrors.company}</p>}
            </div>
            <div>
              <input
                type="email"
                inputMode="email"
                value={lead.email}
                onChange={(e) => setLead({ ...lead, email: e.target.value })}
                placeholder="Work email"
                className="w-full bg-white/5 border border-white/10 focus:border-[#00C9A7] rounded-xl px-4 py-3 text-white text-[14.5px] outline-none transition-colors"
              />
              {leadErrors.email && <p className="text-[#F59E0B] text-xs mt-1">{leadErrors.email}</p>}
            </div>
            <div>
              <input
                type="tel"
                inputMode="tel"
                value={lead.phone}
                onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                placeholder="Phone (optional)"
                className="w-full bg-white/5 border border-white/10 focus:border-[#00C9A7] rounded-xl px-4 py-3 text-white text-[14.5px] outline-none transition-colors"
              />
            </div>

            <label className="flex gap-3 items-start mt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={lead.consent}
                onChange={(e) => setLead({ ...lead, consent: e.target.checked })}
                className="mt-1"
              />
              <span className="text-white/60 text-[13px] leading-relaxed">
                I consent to receive my results and occasional follow-up. See our{' '}
                <Link href="/privacy-policy" className="text-[#00C9A7] hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {leadErrors.consent && <p className="text-[#F59E0B] text-xs">{leadErrors.consent}</p>}

            {submitError && <p className="text-[#F59E0B] text-sm text-center">{submitError}</p>}

            <button
              onClick={submitLead}
              disabled={submitting}
              className="mt-2 bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-6 py-3.5 rounded-xl hover:brightness-95 transition disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'See my full results'}
            </button>
          </div>
        </div>
      )}

      {step === 'report' && report && (
        <div>
          <div className="text-center mb-10">
            <div className="text-[#00C9A7] text-xs font-bold uppercase tracking-widest mb-3">
              Your full report
            </div>
            <div className="font-manrope font-extrabold text-white text-5xl mb-1 tabular-nums">
              {report.score}
            </div>
            <div className="text-white text-lg font-bold">{report.band}</div>
          </div>

          <div className="flex flex-col gap-4 mb-8">
            {report.observations.map((obs, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5">
                <p className="text-white/75 text-[14px] leading-relaxed">{obs}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/6 border border-[#00C9A7]/25 rounded-xl p-5 mb-10">
            <div className="text-[#00C9A7] text-[11px] font-bold uppercase tracking-wide mb-1.5">
              Estimated opportunity
            </div>
            <p className="text-white/75 text-[14px] leading-relaxed">{report.savingsRangeLabel}</p>
          </div>

          <div className="text-center flex flex-col items-center gap-4">
            <Link
              href="/services"
              className="bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-[26px] py-3.5 rounded-xl hover:brightness-95 transition"
            >
              Book your Discovery Audit — £997
            </Link>
            <p className="text-white/45 text-[12px]">Credited in full against your first month if you sign within 60 days.</p>
            <p className="text-white/55 text-[13px]">We&apos;ll email your results too.</p>
          </div>
        </div>
      )}
    </div>
  )
}
