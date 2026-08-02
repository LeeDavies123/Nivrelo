import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/PageHeader'

export const metadata: Metadata = {
  title: 'Services | Nivrelo',
  description:
    'Three ways to work with Nivrelo — start free with an AI Maturity Assessment, go deeper with a Discovery Audit, or bring in a fully managed Digital Workforce.',
}

const services = [
  {
    name: 'Free AI Maturity Assessment',
    price: 'Free',
    weight: 'light' as const,
    body: 'An 8–12 question self-assessment, scored instantly.',
    includes: [
      'A personalised AI Maturity Report — where you stand today',
      'A rough estimate of what a Digital Workforce could save you',
      'No commitment, no card required',
    ],
    cta: { label: 'Take the free assessment', href: '/free-assessment' },
  },
  {
    name: 'Discovery Audit',
    price: '£997',
    weight: 'medium' as const,
    body: 'A structured deep-dive into your actual processes — not a generic template.',
    includes: [
      'Top 3 improvement areas specific to your business',
      'Specific agent recommendations and indicative pricing',
      'Fully credited against your first month if you sign within 60 days',
    ],
    cta: { label: 'Book a Discovery Audit', href: '/free-assessment' },
  },
  {
    name: 'Managed Digital Workforce',
    price: 'From £895/mo',
    weight: 'heavy' as const,
    body: 'Your own AI Digital Workforce, built, deployed and run by Nivrelo.',
    includes: [
      'Up to 16 specialist agents depending on tier',
      'Onboarding, monthly optimisation reviews, BI reporting',
      'Automation workflows, dedicated support, constitutional compliance review',
    ],
    cta: { label: 'See pricing', href: '/pricing' },
  },
]

const weightStyles = {
  light: 'bg-white/4 border-white/8',
  medium: 'bg-white/6 border-white/12',
  heavy: 'bg-white/8 border-[#00C9A7]/30',
}

export default function ServicesPage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          eyebrow="Services"
          title="Three ways to work with us"
          subhead="Start free. Go deeper when you're ready."
          maxWidth="max-w-xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16 items-stretch">
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`rounded-2xl border p-7 flex flex-col ${weightStyles[service.weight]}`}
              style={{ transform: `scale(${1 + i * 0.02})` }}
            >
              <h3 className="font-manrope text-white text-lg font-bold mb-1">{service.name}</h3>
              <div className="text-[#00C9A7] text-xl font-extrabold mb-3">{service.price}</div>
              <p className="text-white/65 text-[13.5px] leading-relaxed mb-5">{service.body}</p>
              <ul className="flex flex-col gap-2.5 mb-7 flex-1">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-2 text-white/70 text-[13px] leading-snug">
                    <span className="text-[#00C9A7] flex-shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={service.cta.href}
                className="text-center bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-5 py-3 rounded-xl hover:brightness-95 transition"
              >
                {service.cta.label}
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center max-w-xl mx-auto">
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            Every engagement is bespoke — these tiers are a starting point, not a fixed menu. See
            the full breakdown, or take the free assessment first if you&apos;re not ready to talk
            numbers yet.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/pricing" className="text-[#00C9A7] text-sm font-semibold hover:underline">
              See full pricing →
            </Link>
            <Link href="/free-assessment" className="text-[#00C9A7] text-sm font-semibold hover:underline">
              Take the free assessment →
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
