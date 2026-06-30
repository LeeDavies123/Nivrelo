import Link from 'next/link'
import { NivreloMark } from '@/components/ui/NivreloMark'

const footerLinks = {
  platform: [
    { label: 'The Digital Workforce', href: '/workforce' },
    { label: 'How It Works',          href: '/how-it-works' },
    { label: 'Free Assessment',       href: '/assessment' },
    { label: 'Discovery Audit',       href: '/audit' },
  ],
  services: [
    { label: 'Foundation Workforce',  href: '/services#foundation' },
    { label: 'Operational Workforce', href: '/services#operational' },
    { label: 'Full Digital Workforce',href: '/services#enterprise' },
    { label: 'Get a Proposal',        href: '/contact' },
  ],
  company: [
    { label: 'About Nivrelo',  href: '/about' },
    { label: 'Resources',    href: '/resources' },
    { label: 'Contact',      href: '/contact' },
    { label: 'Privacy Policy', href: '/legal/privacy' },
  ],
}

const socialLinks = [
  { label: 'LinkedIn', href: '#', icon: 'in' },
  { label: 'X',        href: '#', icon: 'X' },
  { label: 'YouTube',  href: '#', icon: '▶' },
]

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 style={{
        fontFamily:     'var(--font-body)',
        fontSize:       '12px',
        fontWeight:     600,
        letterSpacing:  '0.12em',
        textTransform:  'uppercase',
        color:          'var(--color-slate-600)',
        marginBottom:   '16px',
      }}>
        {title}
      </h3>
      <ul role="list" style={{ listStyle: 'none' }}>
        {links.map(link => (
          <li key={link.href} style={{ marginBottom: '10px' }}>
            <Link
              href={link.href}
              style={{
                fontFamily:     'var(--font-body)',
                fontSize:       '14px',
                color:          'var(--color-slate-300)',
                textDecoration: 'none',
                transition:     'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-cyan)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-slate-300)')}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <hr className="divider-cyan" />

      {/* Main footer grid */}
      <div
        style={{
          background: 'var(--color-space-black)',
          padding:    '64px 48px 48px',
        }}
      >
        <div
          style={{
            maxWidth:             'var(--content-max)',
            margin:               '0 auto',
            display:              'grid',
            gridTemplateColumns:  '1fr 1fr 1fr 1fr',
            gap:                  '48px',
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <NivreloMark size={24} />
              <span style={{
                fontFamily:   'var(--font-display)',
                fontWeight:   800,
                fontSize:     '20px',
                letterSpacing: '-0.02em',
                background:   'linear-gradient(135deg, #00D4FF 0%, #9F67FF 65%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                backgroundClip: 'text',
              }}>
                Nivrelo
              </span>
            </div>
            <p style={{
              fontFamily:  'var(--font-body)',
              fontSize:    '13px',
              color:       'var(--color-slate-600)',
              lineHeight:  1.7,
              marginBottom: '20px',
              maxWidth:    '220px',
            }}>
              Building Digital Workforces for organisations that want to work smarter — not just harder.
            </p>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={`${social.label} — coming soon`}
                  style={{
                    width:          '36px',
                    height:         '36px',
                    borderRadius:   '8px',
                    border:         '1px solid rgba(0,212,255,0.2)',
                    background:     'rgba(0,212,255,0.05)',
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    color:          'var(--color-cyan)',
                    fontSize:       '13px',
                    fontFamily:     'var(--font-body)',
                    fontWeight:     600,
                    textDecoration: 'none',
                    transition:     'background 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'rgba(0,212,255,0.12)'
                    el.style.borderColor = 'var(--color-cyan)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'rgba(0,212,255,0.05)'
                    el.style.borderColor = 'rgba(0,212,255,0.2)'
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Platform" links={footerLinks.platform} />
          <FooterCol title="Services" links={footerLinks.services} />
          <FooterCol title="Company"  links={footerLinks.company} />
        </div>
      </div>

      {/* Footer bottom bar */}
      <div
        style={{
          background:   'var(--color-space-black)',
          borderTop:    '1px solid rgba(255,255,255,0.05)',
          padding:      '20px 48px',
          display:      'flex',
          alignItems:   'center',
          justifyContent: 'space-between',
          flexWrap:     'wrap',
          gap:          '12px',
        }}
        className="footer-bottom"
      >
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize:   '12px',
          color:      'var(--color-slate-600)',
        }}>
          © {year} Nivrelo. All rights reserved. Built by the Nivrelo Digital Workforce.
        </p>
        <div style={{ display: 'flex', gap: '24px' }}>
          {[
            { label: 'Privacy Policy', href: '/legal/privacy' },
            { label: 'Terms of Service', href: '/legal/terms' },
            { label: 'Cookie Policy', href: '/legal/cookies' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily:     'var(--font-body)',
                fontSize:       '12px',
                color:          'var(--color-slate-600)',
                textDecoration: 'none',
                transition:     'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-cyan)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-slate-600)')}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
          footer > div { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </footer>
  )
}
