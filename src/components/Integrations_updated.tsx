import Image from 'next/image'
import {
  siGoogledrive,
  siGithub,
  siNotion,
  siAsana,
  siLinear,
  siHubspot,
  siStripe,
  siJira,
} from 'simple-icons/icons'

interface SvgBrandIcon {
  kind: 'svg'
  title: string
  path: string
  hex: string
}

interface RasterBrandIcon {
  kind: 'raster'
  title: string
  src: string
}

type BrandIcon = SvgBrandIcon | RasterBrandIcon

// 8 of 9 icons come from simple-icons@16.24.1 (MIT licensed, confirmed
// working export names as of this version — see build notes 2026-07-02).
// Slack is NOT included in this package version (no slack.svg exists,
// only slackware.svg for the Linux distro) — sourced separately below.
const SVG_ICONS: SvgBrandIcon[] = [
  { kind: 'svg', ...siGoogledrive },
  { kind: 'svg', ...siGithub },
  { kind: 'svg', ...siNotion },
  { kind: 'svg', ...siAsana },
  { kind: 'svg', ...siLinear },
  { kind: 'svg', ...siHubspot },
  { kind: 'svg', ...siStripe },
  { kind: 'svg', ...siJira },
]

// Sourced directly from Slack's official Brand Center (slack.com/media-kit),
// per their guideline "always use the logo files provided, do not
// re-create." Saved locally at public/icons/. Confirm current Slack brand
// guidelines (attribution requirements, minimum size, clear space) are
// still being followed if this component or its surrounding page changes.
const SLACK_ICON: RasterBrandIcon = {
  kind: 'raster',
  title: 'Slack',
  src: '/icons/SLA-Slack-from-Salesforce-logo.png',
}

// Slack inserted second, matching its prominence in the original list —
// order otherwise doesn't matter functionally.
const ICONS: BrandIcon[] = [SVG_ICONS[0], SLACK_ICON, ...SVG_ICONS.slice(1)]

function IconCard({ icon }: { icon: BrandIcon }) {
  return (
    <div className="bg-white border border-[#1B2B4B]/8 rounded-xl px-[14px] py-[18px] flex items-center gap-3">
      {icon.kind === 'svg' ? (
        <svg
          viewBox="0 0 24 24"
          width={28}
          height={28}
          className="flex-shrink-0"
          aria-hidden="true"
        >
          <path d={icon.path} fill={`#${icon.hex}`} />
        </svg>
      ) : (
        <Image
          src={icon.src}
          alt=""
          width={28}
          height={28}
          className="flex-shrink-0 object-contain"
          aria-hidden="true"
        />
      )}
      <span className="text-[13px] font-bold text-[#1B2B4B]/75">{icon.title}</span>
    </div>
  )
}

/**
 * Section 9 — "Built to connect with the tools you already use."
 *
 * 8 icons are real, licensed brand marks from the `simple-icons` package
 * (MIT licensed, built for exactly this use case). Slack is sourced
 * separately and directly from Slack's own official Brand Center, since
 * this version of simple-icons doesn't include it. Neither is a
 * hand-drawn or scraped approximation — see Design Brief (New Sections)
 * v1.0 for the reasoning.
 *
 * IMPORTANT — accuracy requirement (Article 8 Transparency, copy v1.3):
 * this list is a CAPABILITY statement, not a claim that every integration
 * shown is already live in production for every client. The caption below
 * is required, not optional polish — do not remove it.
 */
export function Integrations() {
  return (
    <section className="bg-[#F5F4F0] px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-11">
          <div className="font-manrope text-[#00C9A7] text-xs font-bold tracking-widest uppercase mb-3 text-center">
            MCP ecosystem
          </div>
          <h2 className="font-manrope font-extrabold text-[#1B2B4B] text-[clamp(1.5rem,3.6vw,2rem)] mb-2.5 tracking-tight">
            Built to connect with the tools you already use.
          </h2>
          <p className="text-[#1B2B4B]/60 text-[14.5px]">
            Nivrelo's Digital Workforce connects through the Model Context Protocol (MCP) — an
            open, fast-growing integration standard.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl mx-auto">
          {ICONS.map((icon) => (
            <IconCard key={icon.title} icon={icon} />
          ))}
        </div>

        <p className="text-center text-[11.5px] text-[#1B2B4B]/45 mt-5">
          Common integrations across the MCP ecosystem. Specific connections are configured per
          client.
        </p>
      </div>
    </section>
  )
}
