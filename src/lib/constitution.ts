// Shared with src/app/constitution/page.tsx and src/app/about/page.tsx.
// Kept out of constitution/page.tsx because Next.js's App Router only
// allows a fixed set of named exports (default, metadata, etc.) from a
// page.tsx file — anything else fails the production type-check.

export const PROMISES = [
  {
    title: "We won't replace your people. We'll make them harder to compete with.",
    body: "Digital employees support your team's judgement — they don't override it. Every decision that matters still has a person accountable for it. We build technology to remove the repetitive parts of a job, not the job itself.",
  },
  {
    title: 'We test everything on ourselves first.',
    body: 'Nivrelo runs on the same Digital Workforce we build for clients. Every recommendation we make has already been proven inside our own business. If something doesn’t work for us, we don’t sell it to you.',
  },
  {
    title: "We tell you what we don't know.",
    body: "We're open about assumptions, limitations, and confidence levels — not just the parts that make a good pitch. If an AI recommendation carries risk, you'll hear about the risk, not just the upside.",
  },
  {
    title: 'Nothing gets built on guesswork.',
    body: "Every recommendation is evidence-based. We're not chasing whatever's trendiest in AI this month — we're solving the problem actually in front of you, and we can show our working.",
  },
  {
    title: 'Your data stays yours.',
    body: 'We collect only what a project genuinely needs, protect what we hold, and design every solution with privacy and security as defaults, not afterthoughts.',
  },
  {
    title: 'Every Digital Workforce we build comes with guardrails.',
    body: 'Clear responsibilities. Defined limits on what each agent can do. Human oversight built in, not bolted on. You always know what your workforce is doing and why.',
  },
  {
    title: 'Big decisions get more than one opinion.',
    body: "Significant strategic calls inside Nivrelo — and in how we advise clients — go through structured internal challenge before they're acted on. We don't bet a client's business on a single AI's opinion, and we don't bet ours on one either.",
  },
]

export const TEST_QUESTIONS = [
  'Does this genuinely improve how people work?',
  'Does it create value we can actually measure?',
  'Are we being transparent about it?',
  'Would we run this inside our own business first?',
  'Is it ethical?',
  'Can it be documented and repeated reliably?',
  'Does it make the way we work better, not just busier?',
]
