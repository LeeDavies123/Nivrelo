'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Tier {
  id: string
  name: string
  monthly: number
  bestFor: string
  mostPopular?: boolean
  features: { label: string; value: string | boolean }[]
}

const tiers: Tier[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    monthly: 895,
    bestFor: 'Sole traders & micro-businesses (1–10 people), first AI adoption',
    features: [
      { label: 'Active agents', value: 'Up to 5' },
      { label: 'Onboarding', value: '2× 60 min sessions' },
      { label: 'Monthly optimisation review', value: true },
      { label: 'Weekly BI pulse report', value: false },
      { label: 'Monthly performance dashboard', value: false },
      { label: 'n8n automation workflows', value: 'Up to 3' },
      { label: 'Support response', value: '48hrs email' },
      { label: 'Dedicated support channel', value: false },
      { label: 'Custom integrations', value: false },
      { label: 'Quarterly review with Customer Success', value: false },
      { label: 'Constitutional compliance review', value: 'Monthly' },
    ],
  },
  {
    id: 'operational',
    name: 'Operational',
    monthly: 1750,
    bestFor: 'Small businesses (10–50 people), multiple departments',
    mostPopular: true,
    features: [
      { label: 'Active agents', value: 'Up to 10' },
      { label: 'Onboarding', value: '3× 60 min sessions' },
      { label: 'Monthly optimisation review', value: true },
      { label: 'Weekly BI pulse report', value: true },
      { label: 'Monthly performance dashboard', value: true },
      { label: 'n8n automation workflows', value: 'Up to 8' },
      { label: 'Support response', value: '24hrs email' },
      { label: 'Dedicated support channel', value: false },
      { label: 'Custom integrations', value: false },
      { label: 'Quarterly review with Customer Success', value: true },
      { label: 'Constitutional compliance review', value: 'Monthly' },
    ],
  },
  {
    id: 'full',
    name: 'Full',
    monthly: 3500,
    bestFor: 'Mid-market SMEs (50–250 people), full deployment',
    features: [
      { label: 'Active agents', value: 'All 16' },
      { label: 'Onboarding', value: '5× 60 min sessions' },
      { label: 'Monthly optimisation review', value: true },
      { label: 'Weekly BI pulse report', value: true },
      { label: 'Monthly performance dashboard', value: true },
      { label: 'n8n automation workflows', value: 'Unlimited' },
      { label: 'Support response', value: 'Same-day (Teams)' },
      { label: 'Dedicated support channel', value: true },
      { label: 'Custom integrations', value: true },
      { label: 'Quarterly review with Customer Success', value: true },
      { label: 'Constitutional compliance review', value: 'Weekly' },
    ],
  },
]

function FeatureValue({ value }: { value: string | boolean }) {
  if (value === true) return <span className="text-[#00C9A7]">✓</span>
  if (value === false) return <span className="text-white/25">—</span>
  return <span className="text-white/80 text-right">{value}</span>
}

export function PricingTiers() {
  const [annual, setAnnual] = useState(false)

  return (
    <div>
      <div className="flex items-center justify-center gap-3 mb-10">
        <span className={`text-sm font-semibold ${!annual ? 'text-white' : 'text-white/45'}`}>Monthly</span>
        <button
          role="switch"
          aria-checked={annual}
          aria-label="Toggle annual pricing"
          onClick={() => setAnnual(a => !a)}
          className="relative w-12 h-7 rounded-full bg-white/15 transition-colors"
          style={{ background: annual ? '#00C9A7' : undefined }}
        >
          <span
            className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform"
            style={{ transform: annual ? 'translateX(20px)' : 'translateX(0)' }}
          />
        </button>
        <span className={`text-sm font-semibold ${annual ? 'text-white' : 'text-white/45'}`}>
          Annual <span className="text-[#00C9A7]">(2 months free)</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
        {tiers.map((tier) => {
          const displayPrice = annual ? tier.monthly * 10 : tier.monthly
          const period = annual ? '/yr' : '/mo'

          return (
            <div
              key={tier.id}
              id={tier.id}
              className={`rounded-2xl border p-7 scroll-mt-24 ${
                tier.mostPopular
                  ? 'bg-white/8 border-[#00C9A7] relative'
                  : 'bg-white/5 border-white/10'
              }`}
            >
              {tier.mostPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#00C9A7] text-[#1B2B4B] text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full">
                  Most popular
                </div>
              )}
              <h3 className="font-manrope text-white text-xl font-bold mb-1 mt-1">{tier.name}</h3>
              <div className="text-white text-3xl font-extrabold mb-1">
                £{displayPrice.toLocaleString('en-GB')}
                <span className="text-white/50 text-sm font-medium">{period}</span>
              </div>
              <p className="text-white/55 text-[12.5px] leading-relaxed mb-6 min-h-[52px]">
                {tier.bestFor}
              </p>

              <ul className="flex flex-col gap-2.5 mb-7">
                {tier.features.map((f) => (
                  <li key={f.label} className="flex justify-between gap-2 text-[12.5px]">
                    <span className="text-white/60">{f.label}</span>
                    <FeatureValue value={f.value} />
                  </li>
                ))}
              </ul>

              <Link
                href="/free-assessment"
                className={`block text-center font-bold text-sm px-5 py-3 rounded-xl transition ${
                  tier.mostPopular
                    ? 'bg-[#00C9A7] text-[#1B2B4B] hover:brightness-95'
                    : 'bg-white/10 text-white hover:bg-white/15'
                }`}
              >
                Book a Discovery Audit
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
