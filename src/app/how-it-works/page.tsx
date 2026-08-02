import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/PageHeader'

export const metadata: Metadata = {
  title: 'How It Works | Nivrelo',
  description:
    "We build it. We run it. You don't configure anything — a plain-language walk-through of the Nivrelo delivery process, start to finish.",
}

const stages = [
  {
    title: 'Free AI Maturity Assessment',
    meta: '5 minutes, no cost',
    body: 'A short set of questions about your team, processes and current tools. You get an instant, personalised score — not a generic report.',
  },
  {
    title: 'Discovery Audit',
    meta: 'Paid, credited against your first month',
    body: 'A structured session where we map your actual processes against the Digital Workforce. Output: a real document — top 3 improvement areas, which agents would help, and indicative cost. No obligation to proceed.',
  },
  {
    title: 'Proposal & Contract',
    meta: '',
    body: "If it's a fit, you get a proposal built the same way we'd build one for ourselves — same Constitutional Test, same rigour. Sign digitally, no lengthy procurement process.",
  },
  {
    title: 'Onboarding',
    meta: '',
    body: 'A structured kickoff — onboarding sessions scale with your tier (2× 60min on Foundation, up to 5× 60min on Full). Your agents are configured against your actual processes, not a generic template.',
  },
  {
    title: 'Ongoing Managed Service',
    meta: '',
    body: 'Weekly/monthly reporting depending on tier, monthly optimisation reviews, and every agent runs against the same 7-question Constitutional Test we hold ourselves to. You always know what’s running, why, and what it’s achieving.',
  },
]

export default function HowItWorksPage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          eyebrow="How it works"
          title="We build it. We run it. You don't configure anything."
          subhead="A plain-language walk-through of the delivery process, start to finish."
          maxWidth="max-w-2xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 mb-16">
          <div
            aria-hidden
            className="hidden lg:block absolute top-[22px] left-[8%] right-[8%] h-px"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.25) 1.5px, transparent 1.5px)',
              backgroundSize: '14px 1px',
              backgroundRepeat: 'repeat-x',
            }}
          />

          {stages.map((stage, i) => (
            <div key={stage.title} className="relative text-center lg:text-left">
              <div className="w-11 h-11 rounded-full bg-[#1B2B4B] border-2 border-[#00C9A7] mx-auto lg:mx-0 mb-4 relative z-10 flex items-center justify-center">
                <span className="text-[#00C9A7] font-manrope font-bold text-sm">{i + 1}</span>
              </div>
              <h3 className="font-manrope text-white text-[15.5px] font-bold mb-1.5">
                {stage.title}
              </h3>
              {stage.meta && (
                <div className="text-[#00C9A7] text-[11.5px] font-semibold mb-2 uppercase tracking-wide">
                  {stage.meta}
                </div>
              )}
              <p className="text-white/60 text-[13.5px] leading-relaxed">{stage.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/6 border border-[#00C9A7]/25 rounded-2xl p-8 mb-16 max-w-3xl mx-auto">
          <p className="text-white text-[15px] leading-relaxed text-center">
            Most AI platforms hand you the tools and leave you to configure them. We design,
            build, and run your Digital Workforce for you — then keep improving it every month.
          </p>
        </div>

        <div className="text-center">
          <Link
            href="/free-assessment"
            className="inline-block bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-[26px] py-3.5 rounded-xl hover:brightness-95 transition"
          >
            Start with your free AI Maturity Assessment
          </Link>
        </div>
      </div>
    </main>
  )
}
