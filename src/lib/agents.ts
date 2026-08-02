import type { Agent } from '@/types'

export const agents: Agent[] = [
  {
    code: 'NOVA-R', name: 'Rachel', role: 'Head of Research', tier: 1, attire: 'smart', publicFacing: true,
    what: 'Investigates any topic. Finds verified intelligence. Rates source quality. Delivers structured findings.',
    portrait: { full: '/agents/rachel-full.webp', card: '/agents/rachel-card.webp', thumb: '/agents/rachel-thumb.webp' },
  },
  {
    code: 'NOVA-A', name: 'Archer', role: 'Chief Architect', tier: 1, attire: 'smart', publicFacing: true,
    what: 'Designs every tool, process, workflow and agent. Nothing gets built without Archer\'s blueprint.',
    portrait: { full: '/agents/archer-full.webp', card: '/agents/archer-card.webp', thumb: '/agents/archer-thumb.webp' },
  },
  {
    code: 'NOVA-B', name: 'Blake', role: 'Head of Build', tier: 1, attire: 'smart', publicFacing: true,
    what: 'Writes code, builds automations, produces prompts and documents. The execution engine.',
    portrait: { full: '/agents/blake-full.webp', card: '/agents/blake-card.webp', thumb: '/agents/blake-thumb.webp' },
  },
  {
    code: 'NOVA-Q', name: 'Quinn', role: 'Quality Director', tier: 1, attire: 'formal', publicFacing: true,
    what: 'Reviews every output across 5 quality layers before deployment. Nothing ships without Quinn\'s sign-off.',
    portrait: { full: '/agents/quinn-full.webp', card: '/agents/quinn-card.webp', thumb: '/agents/quinn-thumb.webp' },
  },
  {
    code: 'NOVA-L', name: 'Lexi', role: 'Chief Learning Officer', tier: 1, attire: 'smart', publicFacing: true,
    what: 'Captures every lesson. Continuously improves processes. Turns experience into reusable knowledge.',
    portrait: { full: '/agents/lexi-full.webp', card: '/agents/lexi-card.webp', thumb: '/agents/lexi-thumb.webp' },
  },
  {
    code: 'NOVA-M', name: 'Maya', role: 'Head of Marketing', tier: 2, attire: 'creative', publicFacing: true,
    what: 'Creates content, manages channels, writes campaigns. Keeps Nivrelo\'s voice consistent and compelling.',
    portrait: { full: '/agents/maya-full.webp', card: '/agents/maya-card.webp', thumb: '/agents/maya-thumb.webp' },
  },
  {
    code: 'NOVA-F', name: 'Felix', role: 'Finance Director', tier: 2, attire: 'formal', publicFacing: true,
    what: 'Tracks finances, models ROI, assesses project feasibility. Every project needs Felix\'s GO before it starts.',
    portrait: { full: '/agents/felix-full.webp', card: '/agents/felix-card.webp', thumb: '/agents/felix-thumb.webp' },
  },
  {
    code: 'NOVA-D', name: 'Darcy', role: 'Head of Design', tier: 2, attire: 'creative', publicFacing: true,
    what: 'Produces brand, visual, web and client design outputs. Makes everything look world-class.',
    portrait: { full: '/agents/darcy-full.webp', card: '/agents/darcy-card.webp', thumb: '/agents/darcy-thumb.webp' },
  },
  {
    code: 'NOVA-BI', name: 'Bex', role: 'Head of Business Intelligence', tier: 2, attire: 'smart', publicFacing: true,
    what: 'Turns data into decisions. Weekly pulse reports, monthly dashboards, strategic scenario models.',
    portrait: { full: '/agents/bex-full.webp', card: '/agents/bex-card.webp', thumb: '/agents/bex-thumb.webp' },
  },
  {
    code: 'NOVA-CS', name: 'Casey', role: 'Customer Success Lead', tier: 2, attire: 'smart', publicFacing: true,
    what: 'Onboards clients, monitors health, drives retention. Makes sure clients succeed and stay.',
    portrait: { full: '/agents/casey-full.webp', card: '/agents/casey-card.webp', thumb: '/agents/casey-thumb.webp' },
  },
  {
    code: 'NOVA-CR', name: 'Ivan', role: 'Compliance & Risk Director', tier: 3, attire: 'formal', publicFacing: true,
    what: 'Monitors risk, ensures compliance, protects client data. Keeps Nivrelo operating responsibly.',
    portrait: { full: '/agents/ivan-full.webp', card: '/agents/ivan-card.webp', thumb: '/agents/ivan-thumb.webp' },
  },
  {
    code: 'NOVA-I', name: 'Chirag', role: 'Chief Innovation Officer', tier: 3, attire: 'creative', publicFacing: true,
    what: 'Runs the evidence-based innovation pipeline. New ideas tested inside Nivrelo before client recommendations.',
    portrait: { full: '/agents/chirag-full.webp', card: '/agents/chirag-card.webp', thumb: '/agents/chirag-thumb.webp' },
  },
  {
    code: 'NOVA-PC', name: 'Preston', role: 'Project Coordinator', tier: 3, attire: 'formal', publicFacing: true,
    what: 'Coordinates all agents across complex projects. Tracks milestones, flags blockers, keeps work on time.',
    portrait: { full: '/agents/preston-full.webp', card: '/agents/preston-card.webp', thumb: '/agents/preston-thumb.webp' },
  },
  {
    code: 'NOVA-PR', name: 'Prue', role: 'Head of Proposals', tier: 3, attire: 'smart', publicFacing: true,
    what: 'Builds 8-section client proposals. Every word crafted to win the right client at the right price.',
    portrait: { full: '/agents/prue-full.webp', card: '/agents/prue-card.webp', thumb: '/agents/prue-thumb.webp' },
  },
  {
    code: 'NOVA-SE', name: 'Sienna', role: 'Sales Enablement Director', tier: 3, attire: 'creative', publicFacing: true,
    what: 'Creates sales assets, outreach sequences, pipeline support. Helps turn interest into signed contracts.',
    portrait: { full: '/agents/sienna-full.webp', card: '/agents/sienna-card.webp', thumb: '/agents/sienna-thumb.webp' },
  },
  {
    code: 'NOVA-UO', name: 'Ulric', role: 'Usage Optimisation Director', tier: 3, attire: 'smart', publicFacing: false,
    what: 'Audits AI usage. Reduces waste. Ensures every tool call earns its cost. The efficiency guardian.',
    portrait: { full: '/agents/ulric-full.webp', card: '/agents/ulric-card.webp', thumb: '/agents/ulric-thumb.webp' },
  },
]

export const agentsByCode = Object.fromEntries(agents.map(a => [a.code, a]))
export const tier1 = agents.filter(a => a.tier === 1)
export const tier2 = agents.filter(a => a.tier === 2)
export const tier3 = agents.filter(a => a.tier === 3)
export const featuredAgents = [
  'NOVA-R', 'NOVA-A', 'NOVA-B', 'NOVA-F', 'NOVA-D', 'NOVA-BI'
].map(code => agentsByCode[code])

// ── PUBLIC-FACING COUNT (single source of truth) ────────────────────────────
// Ulric (Usage Optimisation) is internal/Lee-facing only — not part of client
// delivery, so he's excluded from every public page and count. Import these
// rather than hardcoding a number anywhere copy states the workforce size.
export const publicAgents = agents.filter(a => a.publicFacing)
export const publicTier1 = publicAgents.filter(a => a.tier === 1)
export const publicTier2 = publicAgents.filter(a => a.tier === 2)
export const publicTier3 = publicAgents.filter(a => a.tier === 3)
export const publicAgentCount = publicAgents.length
export const totalAgentCount = agents.length

const NUMBER_WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen',
  'nineteen', 'twenty',
]
export const publicAgentCountWord = NUMBER_WORDS[publicAgentCount] ?? String(publicAgentCount)
