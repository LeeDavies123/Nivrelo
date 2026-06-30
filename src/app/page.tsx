import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:       'Home',
  description: 'Nivrelo builds Digital Workforces for organisations that want to work smarter.',
}

export default function HomePage() {
  return (
    <div
      style={{
        minHeight:      '100vh',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        paddingTop:     'var(--nav-height)',
        textAlign:      'center',
        gap:            '24px',
        padding:        '120px 24px 80px',
      }}
    >
      {/* Phase 1 staging indicator — replaced in Phase 2 */}
      <div
        style={{
          display:        'inline-flex',
          alignItems:     'center',
          gap:            '8px',
          padding:        '6px 16px',
          background:     'rgba(16,185,129,0.12)',
          border:         '1px solid rgba(16,185,129,0.3)',
          borderRadius:   '999px',
          marginBottom:   '8px',
        }}
      >
        <span style={{
          width:        '8px',
          height:       '8px',
          borderRadius: '50%',
          background:   'var(--color-emerald)',
          display:      'inline-block',
          animation:    'pulse 2s infinite',
        }} />
        <span style={{
          fontFamily:  'var(--font-mono)',
          fontSize:    '12px',
          fontWeight:  500,
          letterSpacing: '0.12em',
          color:       'var(--color-emerald)',
        }}>
          PHASE 1 — FOUNDATION LIVE
        </span>
      </div>

      <h1
        style={{
          fontFamily:    'var(--font-display)',
          fontWeight:    800,
          fontSize:      'clamp(40px, 6vw, 72px)',
          letterSpacing: '-0.03em',
          lineHeight:    1.05,
          maxWidth:      '800px',
        }}
      >
        Your organisation.{' '}
        <span className="text-gradient-animate">Working smarter.</span>
      </h1>

      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize:   '18px',
        color:      'var(--color-slate-300)',
        maxWidth:   '560px',
        lineHeight: 1.7,
      }}>
        Blake is building. Phase 2 — the full home page, agent cards and hero — begins as soon as Quinn signs off this foundation.
      </p>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
        <a href="/workforce" className="btn-primary">Meet the Workforce</a>
        <a href="/assessment" className="btn-ghost">Free Assessment</a>
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}
