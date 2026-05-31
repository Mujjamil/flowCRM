import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
    )

    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = ['Features', 'Pipeline', 'Tech Stack', 'Architecture']
  const hrefs = ['#features', '#pipeline', '#tech-stack', '#tech-stack']

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass' : 'bg-transparent'
      }`}
      style={{ borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Logo — "Flow" in Playfair italic, "CRM" in DM Sans */}
        <a href="#" className="flex items-center gap-3 no-underline" id="nav-logo">
          <div style={{
            width: 30, height: 30,
            background: 'var(--accent)',
            borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 14px rgba(37,211,102,0.35)',
            flexShrink: 0,
          }}>
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <path d="M9 2C5.13 2 2 5.13 2 9c0 1.3.36 2.52.97 3.56L2 16l3.44-.97A6.98 6.98 0 009 16c3.87 0 7-3.13 7-7s-3.13-7-7-7zm3.6 9.56c-.15.42-1.05.84-1.44.89-.39.05-.74.18-2.36-.49-2-.82-3.27-2.86-3.37-2.99-.1-.13-.83-1.1-.83-2.1s.52-1.49.72-1.7c.2-.2.43-.25.57-.25h.4c.13 0 .31-.05.48.37.17.42.58 1.41.63 1.51.05.1.08.22.02.35-.06.13-.1.21-.2.32-.1.11-.21.25-.3.34-.1.1-.21.2-.09.4.12.2.54.89 1.16 1.44.8.71 1.47.93 1.67 1.03.2.1.32.08.44-.05.12-.13.51-.6.65-.8.14-.2.28-.17.47-.1.19.07 1.2.57 1.4.67.2.1.34.15.39.24.05.09.05.51-.1.93z" fill="#000"/>
            </svg>
          </div>
          <span style={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontStyle: 'italic',
              fontSize: '1.2rem',
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}>Flow</span>
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '1.05rem',
              color: 'var(--text-primary)',
              letterSpacing: '0.02em',
            }}>CRM</span>
          </span>
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <a
              key={link}
              href={hrefs[i]}
              id={`nav-link-${link.toLowerCase().replace(' ', '-')}`}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.01em',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          id="nav-cta"
          className="btn-primary"
          style={{ padding: '8px 18px', fontSize: '13px', borderRadius: 6 }}
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Request Demo
        </button>
      </div>
    </nav>
  )
}
