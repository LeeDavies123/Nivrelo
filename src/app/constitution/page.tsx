import Link from 'next/link'
import type { Metadata } from 'next'
import { PROMISES, TEST_QUESTIONS } from '@/lib/constitution'

export const metadata: Metadata = {
  title: 'Our Constitution | Nivrelo',
  description:
    'The written commitments Nivrelo holds itself to on every project — trust you can actually inspect, not just take our word for.',
}

export default function ConstitutionPage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-manrope text-[#00C9A7] text-xs font-bold tracking-widest uppercase mb-4">
            Our Constitution
          </div>
          <h1 className="font-inter font-extrabold text-white text-[clamp(1.8rem,4.5vw,2.75rem)] mb-5 tracking-tight">
            The promises we make before we make anything for you.
          </h1>
          <p className="text-white/65 text-[15px] leading-relaxed">
            Every AI consultancy will tell you it&apos;s trustworthy. We&apos;d rather show you
            what that actually means in practice — the specific commitments we hold ourselves
            to on every project, written down, and tested against on every decision we make.
          </p>
        </div>

        <div className="flex flex-col gap-9 mb-16">
          {PROMISES.map((promise) => (
            <div key={promise.title} className="border-l-2 border-[#00C9A7] pl-6">
              <h2 className="font-manrope font-bold text-white text-lg mb-2 leading-snug">
                {promise.title}
              </h2>
              <p className="text-white/65 text-sm leading-relaxed">{promise.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/6 border border-white/10 rounded-2xl p-8 mb-16">
          <h2 className="font-manrope font-extrabold text-white text-xl mb-5 text-center">
            The test every decision goes through
          </h2>
          <p className="text-white/60 text-sm text-center mb-6 leading-relaxed">
            Before Nivrelo implements anything significant — for ourselves or for a client —
            we ask seven questions:
          </p>
          <ol className="flex flex-col gap-3">
            {TEST_QUESTIONS.map((q, i) => (
              <li key={q} className="flex gap-3 items-start text-white/85 text-sm">
                <span className="text-[#00C9A7] font-bold flex-shrink-0">{i + 1}.</span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
          <p className="text-white/50 text-xs text-center mt-6 italic">
            If the answer to any of these is no, it doesn&apos;t ship — to us or to you.
          </p>
        </div>

        <div className="text-center">
          <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            You&apos;re not just buying software or a consulting engagement. You&apos;re
            trusting an outside organisation to build something that touches how your people
            work every day. We believe the future of work is people and intelligent Digital
            Workforces achieving more together than either could alone.
          </p>
          <Link href="/" className="text-[#00C9A7] text-sm font-semibold hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}
