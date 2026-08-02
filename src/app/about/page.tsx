import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/PageHeader'
import { PROMISES } from '@/lib/constitution'

export const metadata: Metadata = {
  title: 'About Nivrelo | Nivrelo',
  description:
    "Nivrelo's own operations run entirely on the Digital Workforce we sell. Every agent, every process, every recommendation — tested here first.",
}

// A short editorial pull of 2-3 of the 7 Constitution promises — linked
// through to /constitution rather than duplicated in full, per the brief.
const featuredPromiseTitles = [
  'We test everything on ourselves first.',
  'Big decisions get more than one opinion.',
  "We won't replace your people. We'll make them harder to compete with.",
]
const featuredPromises = PROMISES.filter(p => featuredPromiseTitles.includes(p.title))

export default function AboutPage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <PageHeader
          eyebrow="About Nivrelo"
          title="We run on what we build"
          subhead="Nivrelo's own operations run entirely on the Digital Workforce we sell. Every agent, every process, every recommendation — tested here first."
          maxWidth="max-w-2xl"
        />

        {/* ── THE STORY ─────────────────────────────────────────────────── */}
        <section className="mb-16">
          <h2 className="font-manrope text-white text-2xl font-bold mb-5">The story</h2>
          <p className="text-white/70 text-[16px] leading-loose">
            Most organisations either bolt on disconnected AI tools or hire their way through
            repetitive work. Nivrelo was built to prove a third way — a structured, accountable
            Digital Workforce that works alongside people, not instead of them. Before any of it
            reaches a client, it runs Nivrelo itself: the research, the build process, the
            finance, the marketing, the quality checks. If it doesn&apos;t hold up inside our own
            business, it doesn&apos;t go out the door.
          </p>
        </section>

        {/* ── WHAT WE BELIEVE ───────────────────────────────────────────── */}
        <section className="mb-16">
          <h2 className="font-manrope text-white text-2xl font-bold mb-5">What we believe</h2>
          <div className="flex flex-col gap-6 mb-6">
            {featuredPromises.map((promise) => (
              <div key={promise.title} className="border-l-2 border-[#00C9A7] pl-5">
                <h3 className="font-manrope font-bold text-white text-base mb-1.5 leading-snug">
                  {promise.title}
                </h3>
                <p className="text-white/60 text-[13.5px] leading-relaxed">{promise.body}</p>
              </div>
            ))}
          </div>
          <Link href="/constitution" className="text-[#00C9A7] text-sm font-semibold hover:underline">
            Read the full Constitution →
          </Link>
        </section>

        {/* ── PROVEN INSIDE NIVRELO FIRST ───────────────────────────────── */}
        <section className="mb-16">
          <h2 className="font-manrope text-white text-2xl font-bold mb-5">
            Proven inside Nivrelo first
          </h2>
          <p className="text-white/70 text-[16px] leading-loose mb-4">
            Every one of the 16 agents runs Nivrelo&apos;s own research, build, finance, marketing
            and quality processes before a single recommendation reaches a client.
          </p>
          <Link href="/workforce" className="text-[#00C9A7] text-sm font-semibold hover:underline">
            Meet the workforce →
          </Link>
        </section>

        {/* ── FOUNDER ────────────────────────────────────────────────────── */}
        <section className="mb-16">
          <h2 className="font-manrope text-white text-2xl font-bold mb-5">Founder</h2>
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div
              className="w-28 h-28 rounded-full border-2 border-dashed border-white/20 flex-shrink-0 flex items-center justify-center text-white/35 text-[11px] text-center px-2"
              aria-label="Founder headshot — coming soon"
            >
              Headshot coming soon
            </div>
            <p className="text-white/70 text-[16px] leading-loose">
              Lee founded Nivrelo as sole decision-maker — every agent output requires his
              explicit approval before it reaches a client. That&apos;s not a scaling
              inefficiency; it&apos;s the point. Digital employees support judgement, they
              don&apos;t replace accountability, and right now that accountability sits with one
              person who reviews everything the workforce produces.
            </p>
          </div>
        </section>

        {/* ── CTAs ───────────────────────────────────────────────────────── */}
        <div className="text-center pt-8 border-t border-white/8">
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <Link href="/constitution" className="text-white font-semibold text-sm px-6 py-3 rounded-xl border border-white/25 hover:bg-white/5 transition">
              See the Constitution
            </Link>
            <Link href="/workforce" className="text-white font-semibold text-sm px-6 py-3 rounded-xl border border-white/25 hover:bg-white/5 transition">
              Meet the Workforce
            </Link>
          </div>
          <Link
            href="/free-assessment"
            className="inline-block bg-[#00C9A7] text-[#1B2B4B] font-bold text-sm px-[26px] py-3.5 rounded-xl hover:brightness-95 transition"
          >
            Take the free assessment
          </Link>
        </div>
      </div>
    </main>
  )
}
