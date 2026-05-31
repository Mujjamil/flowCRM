import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

// ─── Stats Bar ───────────────────────────────────────────────────────────────
const statsData = [
  { value: 50, prefix: '< ', suffix: 'ms', label: 'API Response Time' },
  { value: 3, prefix: '', suffix: '', label: 'BullMQ Queues' },
  { value: 6, prefix: '', suffix: '', label: 'Pipeline Stages' },
  { value: 14, prefix: '', suffix: 'd', label: 'Lost Lead Threshold' },
]

function StatsBar() {
  const [counts, setCounts] = useState(statsData.map(() => 0))
  const sectionRef = useRef(null)
  const triggered = useRef(false)

  useEffect(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        if (triggered.current) return
        triggered.current = true
        statsData.forEach((stat, i) => {
          const obj = { val: 0 }
          gsap.to(obj, {
            val: stat.value,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              setCounts(prev => {
                const next = [...prev]
                next[i] = Math.round(obj.val)
                return next
              })
            },
          })
        })
      },
    })
  }, [])

  return (
    <section ref={sectionRef} style={{
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'rgba(0,0,0,0.3)',
      padding: '70px 0',
    }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {statsData.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }} id={`stat-${i}`}>
              {/* Playfair Display 700 for premium serif numerals */}
              <div className="counter-number">
                {stat.prefix}{counts[i]}{stat.suffix}
              </div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--text-muted)',
                marginTop: 8,
                letterSpacing: '0.01em',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA Section ─────────────────────────────────────────────────────────────
function CTASection() {
  const itemsRef = useRef([])

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return
      gsap.fromTo(el,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: i * 0.12, scrollTrigger: { trigger: el, start: 'top 85%' } }
      )
    })
  }, [])

  return (
    <section id="contact" style={{ padding: '130px 0', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
      {/* Radial glow blob */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 700, height: 700,
        background: 'radial-gradient(circle, rgba(37,211,102,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div className="max-w-3xl mx-auto px-6" style={{ position: 'relative', zIndex: 1 }}>

        <div ref={el => itemsRef.current[0] = el}>
          <span className="mono-badge">// ready to ship</span>
        </div>

        {/* Playfair Display headings */}
        <h2 ref={el => itemsRef.current[1] = el} style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          marginTop: 28,
          marginBottom: 0,
          color: 'var(--text-primary)',
        }}>
          Turn WhatsApp into
        </h2>

        <h2 ref={el => itemsRef.current[2] = el} className="glow-text" style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontStyle: 'italic',
          fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          marginBottom: 32,
        }}>
          your sales engine.
        </h2>

        <p ref={el => itemsRef.current[3] = el} style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 300,
          fontSize: '1rem',
          color: 'var(--text-muted)',
          lineHeight: 1.8,
          marginBottom: 44,
          maxWidth: 520,
          margin: '0 auto 44px',
        }}>
          FlowCRM brings together WhatsApp, BullMQ, Redis, Socket.IO, and MongoDB into a single production-ready platform. Ship your first deal from your dashboard in minutes.
        </p>

        <div ref={el => itemsRef.current[4] = el} className="flex flex-wrap gap-4 justify-center" style={{ marginBottom: 52 }}>
          <button id="cta-demo-btn" className="btn-primary" onClick={() => alert('Demo request received! We will contact you shortly.')}>
            Request a Demo →
          </button>
          <a id="cta-source-btn" href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <GithubIcon size={15} />
            View Source
          </a>
        </div>

        {/* Trust line */}
        <div ref={el => itemsRef.current[5] = el} style={{ display: 'flex', flexWrap: 'wrap', gap: 28, justifyContent: 'center' }}>
          {['TypeScript Monorepo', 'Redis-Backed Queues', 'Real-Time Socket.IO', 'GDPR-Safe Opt-Ins'].map((item) => (
            <div key={item} style={{
              display: 'flex', alignItems: 'center', gap: 7,
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: '13px',
              color: 'var(--text-muted)',
              letterSpacing: '0.01em',
            }}>
              <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)' }} />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '28px 0', background: 'rgba(0,0,0,0.3)' }}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo — mirrors Navbar split wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 22, height: 22, background: 'var(--accent)', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="12" height="12" viewBox="0 0 18 18" fill="none">
              <path d="M9 2C5.13 2 2 5.13 2 9c0 1.3.36 2.52.97 3.56L2 16l3.44-.97A6.98 6.98 0 009 16c3.87 0 7-3.13 7-7s-3.13-7-7-7zm3.6 9.56c-.15.42-1.05.84-1.44.89-.39.05-.74.18-2.36-.49-2-.82-3.27-2.86-3.37-2.99-.1-.13-.83-1.1-.83-2.1s.52-1.49.72-1.7c.2-.2.43-.25.57-.25h.4c.13 0 .31-.05.48.37.17.42.58 1.41.63 1.51.05.1.08.22.02.35-.06.13-.1.21-.2.32-.1.11-.21.25-.3.34-.1.1-.21.2-.09.4.12.2.54.89 1.16 1.44.8.71 1.47.93 1.67 1.03.2.1.32.08.44-.05.12-.13.51-.6.65-.8.14-.2.28-.17.47-.1.19.07 1.2.57 1.4.67.2.1.34.15.39.24.05.09.05.51-.1.93z" fill="#000"/>
            </svg>
          </div>
          <span style={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontStyle: 'italic', fontSize: '1rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>Flow</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>CRM</span>
          </span>
        </div>

        <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center' }}>
          Built with React · Node · BullMQ · Redis · MongoDB · Socket.IO
        </p>

        <div style={{ display: 'flex', gap: 18 }}>
          {[
            { id: 'footer-twitter', href: 'https://twitter.com', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
            { id: 'footer-github', href: 'https://github.com', icon: <GithubIcon size={16} /> },
          ].map(({ id, href, icon }) => (
            <a key={id} id={id} href={href} target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease', display: 'flex' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Default export ───────────────────────────────────────────────────────────
export default function Stats() {
  return (
    <>
      <StatsBar />
      <CTASection />
      <Footer />
    </>
  )
}
