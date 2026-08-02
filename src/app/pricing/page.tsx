import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/PageHeader'
import { PricingTiers } from '@/components/PricingTiers'

export const metadata: Metadata = {
  title: 'Pricing | Nivrelo',
  description:
    'Three starting points for a managed Digital Workforce — Foundation, Operational and Full. Every installation is scoped to the client during the Discovery Audit.',
}

export default function PricingPage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          eyebrow="Pricing"
          title="Pricing"
          subhead="Three starting points. Every Digital Workforce is scoped to the client — think of these as the shape of what's possible, not a fixed menu."
          maxWidth="max-w-2xl"
        />

        <PricingTiers />

        <div className="bg-white/6 border border-[#00C9A7]/25 rounded-2xl p-7 my-10 max-w-3xl mx-auto text-center">
          <p className="text-white text-[14.5px] leading-relaxed">
            Every managed service contract starts with a <strong>£997 Discovery Audit</strong> —
            fully credited against your first month if you sign within 60 days. This isn&apos;t a
            sales gate; it&apos;s how we make sure the tier we recommend actually fits your
            business before you commit to anything.
          </p>
        </div>

        <div className="bg-white/4 border border-white/10 rounded-2xl p-6 mb-14 max-w-3xl mx-auto text-center">
          <p className="text-white/70 text-[13px] leading-relaxed">
            These tiers are starting points. Every installation is scoped to the client&apos;s
            actual processes and priced accordingly during the Discovery Audit — final pricing
            may be higher or lower than the figures shown here depending on complexity,
            integrations, and agent count.
          </p>
        </div>

        <div className="text-center flex flex-col items-center gap-4">
          <Link
            href="/free-assessment"
            className="inline-block bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-[26px] py-3.5 rounded-xl hover:brightness-95 transition"
          >
            Book a Discovery Audit
          </Link>
          <Link href="/free-assessment" className="text-[#00C9A7] text-sm font-semibold hover:underline">
            Not sure yet? Take the free assessment first
          </Link>
        </div>
      </div>
    </main>
  )
}
