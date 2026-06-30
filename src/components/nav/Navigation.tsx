'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { NivreloMark } from '@/components/ui/NivreloMark'

const navLinks = [
  { label: 'The Workforce', href: '/workforce' },
  { label: 'How It Works',  href: '/how-it-works' },
  { label: 'Services',      href: '/services' },
  { label: 'About',         href: '/about' },
]

export function Navigation() {
  const [scrolled,     setScrolled]     = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)
  const [markHovered,  setMarkHovered]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <nav
        style={{
          position:        'fixed',
          top:             0,
          left:            0,
          right:           0,
          zIndex:          100,
          height:          '72px',
          display:         'flex',
          alignItems:      'center',
          justifyContent:  'space-between',
          padding:         '0 48px',
          background:      scrolled
            ? 'rgba(10,15,30,0.98)'
            : 'rgba(10,15,30,0.85)',
          backdropFilter:  'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom:    '1px solid rgba(0,212,255,0.12)',
          transition:      'background 0.3s ease',
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
          onMouseEnter={() => setMarkHovered(true)}
          onMouseLeave={() => setMarkHovered(false)}
          aria-label="Nivrelo — home"
        >
          <NivreloMark size={28} animated={markHovered} />
          <span
            style={{
              fontFamily:   'var(--font-display)',
              fontWeight:   800,
              fontSize:     '22px',
              letterSpacing: '-0.02em',
              background:   'linear-gradient(135deg, #00D4FF 0%, #9F67FF 65%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent',
              backgroundClip: 'text',
            }}
          >
            Nivrelo
          </span>
        </Link>

        {/* Desktop links */}
        <ul
          role="list"
          style={{
            display:    'flex',
            gap:        '36px',
            listStyle:  'none',
            alignItems: 'center',
          }}
          className="nav-desktop-links"
        >
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                style={{
                  fontFamily:     'var(--font-body)',
                  fontSize:       '14px',
                  fontWeight:     500,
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

        {/* CTA + mobile hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/assessment" className="btn-primary" style={{ fontSize: '14px', padding: '10px 20px' }}>
            Free Assessment
          </Link>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{
              display:    'none',
              background: 'none',
              border:     'none',
              cursor:     'pointer',
              padding:    '4px',
              color:      'var(--color-white)',
            }}
            className="nav-hamburger"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></>
              }
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          style={{
            position:   'fixed',
            inset:      0,
            zIndex:     99,
            background: 'var(--color-space-black)',
            display:    'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap:        '40px',
          }}
          role="dialog"
          aria-label="Mobile navigation"
        >
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily:     'var(--font-display)',
                fontSize:       '32px',
                fontWeight:     800,
                letterSpacing:  '-0.02em',
                color:          'var(--color-white)',
                textDecoration: 'none',
                transition:     'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-cyan)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-white)')}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/assessment"
            onClick={() => setMenuOpen(false)}
            className="btn-primary"
            style={{ fontSize: '16px', marginTop: '16px' }}
          >
            Free Assessment
          </Link>
        </div>
      )}

      {/* Responsive CSS */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
          .nav-hamburger { display: flex !important; }
          nav { padding: 0 24px !important; }
        }
      `}</style>
    </>
  )
}
