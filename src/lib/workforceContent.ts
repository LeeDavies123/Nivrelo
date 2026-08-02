// Expanded /workforce page copy — pulled verbatim from
// Nivrelo-Phase3-Build-Brief_v1.1 §1c (per-agent) and §1b (connectivity edges).
// Kept separate from agents.ts's one-line `what` tagline, which still powers
// the homepage Workforce Showcase's lighter card treatment.

export interface AgentDetail {
  doWhat: string
  produce: string
  workWith: string
}

export const agentDetails: Record<string, AgentDetail> = {
  'NOVA-R': {
    doWhat: 'Investigates any topic iteratively — market intelligence, competitor research, technology evaluation — cross-checking every key claim against at least two sources before she stops.',
    produce: 'Structured research reports, competitive intelligence briefings, technology evaluation verdicts.',
    workWith: 'Feeds nearly every other agent — the starting point for Archer, Maya, Felix, Chirag and Sienna.',
  },
  'NOVA-A': {
    doWhat: "Converts Rachel's research into a specification precise enough that Blake can't misread it — process maps, workflow blueprints, agent and website architecture.",
    produce: 'Technical specifications, workflow blueprints, agent design documents.',
    workWith: 'Receives from Rachel, hands off to Blake, reviews every build before it reaches Quinn.',
  },
  'NOVA-B': {
    doWhat: "Executes Archer's specification exactly — code, n8n workflows, prompts, integrations — and stops to ask rather than guessing if anything is ambiguous.",
    produce: 'Documented source code, configured automations, tested prompts, committed builds.',
    workWith: 'Receives from Archer, hands every build to Quinn for independent review.',
  },
  'NOVA-Q': {
    doWhat: "The independent gatekeeper — verifies every build against spec, tests it herself rather than taking Blake's word for it, and runs a security pass before anything ships.",
    produce: 'PASS/FAIL QA reports with detailed findings and escalation notes.',
    workWith: 'Receives from Blake, sends failures back to Blake or Archer, feeds patterns to Lexi.',
  },
  'NOVA-L': {
    doWhat: 'Runs in parallel with every other agent, watching what works and what fails across the whole workforce, and turning that into updated SOPs and sharper prompts.',
    produce: 'Revised SOPs and prompts, Lessons Learned documents, a Monthly Workforce Health Report.',
    workWith: 'Every agent — the connective tissue that makes the workforce get better over time, not just execute.',
  },
  'NOVA-M': {
    doWhat: "Plans and writes Nivrelo's content — LinkedIn, blog, campaigns — in a consistent brand voice, and never publishes without Lee's sign-off.",
    produce: 'Content calendar, LinkedIn posts and articles, monthly content performance reports.',
    workWith: "Briefs Rachel for research, works with Bex on what's resonating, coordinates with Casey on client testimonials.",
  },
  'NOVA-F': {
    doWhat: "Tracks Nivrelo's own financial health and models client ROI, running a cost assessment before any project is greenlit.",
    produce: 'Monthly P&L, client ROI estimates and actuals, pre-project GO/NO GO assessments.',
    workWith: 'Feeds Bex financial data, works with Prue on proposal pricing, coordinates with Preston on project financials.',
  },
  'NOVA-D': {
    doWhat: 'Owns everything visual — brand system, website design, client-facing graphics — always in service of communicating clearly, never decoration for its own sake.',
    produce: 'Brand guidelines, website mockups and component specs, marketing graphics.',
    workWith: 'Takes briefs from Archer and Maya, hands finished assets to Blake to build.',
  },
  'NOVA-BI': {
    doWhat: 'Pulls data from every corner of the operation — financial, marketing, client, project — and turns it into dashboards Lee can act on in minutes.',
    produce: 'Monthly Performance Dashboard, financial and client intelligence reports, scenario models.',
    workWith: 'Cross-cutting — receives from Felix, Lexi, Maya, Casey, Preston and Rachel.',
  },
  'NOVA-CS': {
    doWhat: 'Owns the client relationship after the sale — structured onboarding, ongoing health scoring, and catching risk or expansion signals early.',
    produce: 'Client Health Records, NPS results, Churn Risk Reports.',
    workWith: 'Flags expansion opportunities to Sienna, testimonial candidates to Maya, health data to Bex.',
  },
  'NOVA-CR': {
    doWhat: 'The conscience of the workforce — GDPR and data protection, an ethical AI checklist applied to every agent and every client deployment, and a live operational risk register.',
    produce: 'Data Processing Register, Ethical AI Assessments, Compliance Clearance decisions.',
    workWith: 'Cross-cutting across every agent; clears every new project before build begins.',
  },
  'NOVA-I': {
    doWhat: 'Continuously scans the AI landscape and evaluates new tools against real needs — filtering signal from hype rather than chasing every release.',
    produce: 'Monthly Innovation Briefing, Adopt/Pilot/Watch/Pass verdicts on new tools, Capability Gap Reports.',
    workWith: "Pulls from Rachel's research, checks feasibility with Archer and risk with Ivan before anything is adopted.",
  },
  'NOVA-PC': {
    doWhat: "The single source of truth for what's happening across every active project — tracking milestones and surfacing blockers before they become crises.",
    produce: 'Live Project Register, Weekly Status Report, Project Closure Checklist.',
    workWith: 'Cross-cutting coordination across all agents; close ties to Casey, Felix and Bex.',
  },
  'NOVA-PR': {
    doWhat: 'Turns a discovery brief into a proposal that wins — clear scope, realistic timeline, honest ROI framing, never overselling.',
    produce: 'Full client proposals (8-section structure), a reusable proposal component library.',
    workWith: 'Receives briefs from Sienna, pulls pricing from Felix, technical input from Archer, and a compliance check from Ivan before it reaches Lee.',
  },
  'NOVA-SE': {
    doWhat: 'Prepares Lee for every sales conversation — qualifying leads, building pre-call discovery packs, and turning call notes into a clean brief.',
    produce: 'Lead qualification verdicts, pre-call discovery packs, structured Discovery Briefs, pipeline tracking.',
    workWith: 'Hands off to Prue for proposals, coordinates with Casey on expansion signals.',
  },
}

export interface WorkforceEdge {
  from: string
  to: string
}

// Who-works-with-whom, from Build Brief §1b. Ulric excluded — internal-only,
// not part of the public connectivity map.
export const workforceEdges: WorkforceEdge[] = [
  { from: 'NOVA-R', to: 'NOVA-A' },
  { from: 'NOVA-R', to: 'NOVA-M' },
  { from: 'NOVA-R', to: 'NOVA-F' },
  { from: 'NOVA-R', to: 'NOVA-I' },
  { from: 'NOVA-R', to: 'NOVA-SE' },
  { from: 'NOVA-A', to: 'NOVA-B' },
  { from: 'NOVA-A', to: 'NOVA-L' },
  { from: 'NOVA-B', to: 'NOVA-Q' },
  { from: 'NOVA-B', to: 'NOVA-L' },
  { from: 'NOVA-Q', to: 'NOVA-A' },
  { from: 'NOVA-Q', to: 'NOVA-L' },
  { from: 'NOVA-L', to: 'NOVA-R' },
  { from: 'NOVA-L', to: 'NOVA-M' },
  { from: 'NOVA-L', to: 'NOVA-CR' },
  { from: 'NOVA-M', to: 'NOVA-BI' },
  { from: 'NOVA-M', to: 'NOVA-CS' },
  { from: 'NOVA-F', to: 'NOVA-BI' },
  { from: 'NOVA-F', to: 'NOVA-PR' },
  { from: 'NOVA-F', to: 'NOVA-PC' },
  { from: 'NOVA-D', to: 'NOVA-A' },
  { from: 'NOVA-D', to: 'NOVA-M' },
  { from: 'NOVA-D', to: 'NOVA-B' },
  { from: 'NOVA-BI', to: 'NOVA-CS' },
  { from: 'NOVA-BI', to: 'NOVA-PC' },
  { from: 'NOVA-BI', to: 'NOVA-R' },
  { from: 'NOVA-CS', to: 'NOVA-SE' },
  { from: 'NOVA-CR', to: 'NOVA-F' },
  { from: 'NOVA-I', to: 'NOVA-A' },
  { from: 'NOVA-I', to: 'NOVA-CR' },
  { from: 'NOVA-PC', to: 'NOVA-CS' },
  { from: 'NOVA-PR', to: 'NOVA-SE' },
  { from: 'NOVA-PR', to: 'NOVA-A' },
  { from: 'NOVA-PR', to: 'NOVA-CR' },
  { from: 'NOVA-SE', to: 'NOVA-PR' },
]
