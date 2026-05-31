import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const leads = [
  { name: 'Sarah K.', msg: 'Interested in demo', status: 'hot', unread: 3, initials: 'SK', color: '#25d366' },
  { name: 'Marco R.', msg: 'Need pricing info', status: 'warm', unread: 1, initials: 'MR', color: '#00d4ff' },
  { name: 'Priya S.', msg: 'Follow up tmrw', status: 'cold', unread: 0, initials: 'PS', color: '#a78bfa' },
  { name: 'James L.', msg: 'Ready to sign', status: 'hot', unread: 2, initials: 'JL', color: '#fb923c' },
]

const statusColors = { hot: '#25d366', warm: '#fb923c', cold: '#6b7280' }

function DashboardCard() {
  return (
    <div style={{
      background: 'var(--card)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 16,
      overflow: 'hidden',
      width: '100%',
      maxWidth: 520,
      boxShadow: '0 0 60px rgba(37,211,102,0.1)',
      animation: 'float 4s ease-in-out infinite',
    }}>
      {/* Title bar */}
      <div style={{ background: '#0a0c10', padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57' }} />
          <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#27c93f' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', animation: 'pulseRing 1.5s infinite' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--accent)', fontWeight: 500, letterSpacing: '0.1em' }}>LIVE</span>
        </div>
      </div>

      {/* Main content */}
      <div style={{ display: 'flex', height: 340 }}>
        {/* Sidebar */}
        <div style={{ width: 160, borderRight: '1px solid var(--border)', overflowY: 'auto', flexShrink: 0 }}>
          <div style={{ padding: '10px 10px 6px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
            Leads · {leads.length}
          </div>
          {leads.map((lead, i) => (
            <div key={i} style={{
              padding: '8px 10px',
              display: 'flex', alignItems: 'center', gap: 8,
              borderBottom: '1px solid rgba(255,255,255,0.04)',
              background: i === 0 ? 'rgba(37,211,102,0.05)' : 'transparent',
              cursor: 'pointer',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: `${lead.color}18`, border: `1px solid ${lead.color}33`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.52rem', fontWeight: 600, color: lead.color, flexShrink: 0,
                fontFamily: 'var(--font-sans)',
              }}>
                {lead.initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.63rem', fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead.name}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.58rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead.msg}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                {lead.unread > 0 && (
                  <div style={{ background: 'var(--accent)', color: '#000', borderRadius: '50%', width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.48rem', fontWeight: 700 }}>{lead.unread}</div>
                )}
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: statusColors[lead.status] }} />
              </div>
            </div>
          ))}
        </div>

        {/* Chat area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(37,211,102,0.15)', border: '1px solid rgba(37,211,102,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.48rem', fontWeight: 600, color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}>SK</div>
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.63rem', fontWeight: 500, color: 'var(--text-primary)' }}>Sarah K.</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.52rem', color: 'var(--accent)', letterSpacing: '0.06em' }}>● online</div>
            </div>
          </div>

          <div style={{ flex: 1, padding: '12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="chat-bubble">Hey! I saw your platform — when can we do a demo? 👋</div>
            <div className="chat-bubble out">Hi Sarah! I can schedule one for tomorrow 2 PM. Does that work?</div>
            <div className="chat-bubble">Perfect! Also, do you have Redis integration?</div>
            <div className="chat-bubble out">Yes — Redis-backed queues with BullMQ. 100% real-time ⚡</div>
            <div className="chat-bubble">Wow, impressive. Confirmed for 2 PM! ✅</div>
          </div>

          <div style={{ padding: '8px 10px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 5, padding: '6px 10px', fontFamily: 'var(--font-sans)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>Type a message...</div>
            <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderTop: '1px solid var(--border)', background: 'rgba(0,0,0,0.3)' }}>
        {[
          { label: 'Response Time', value: '< 50ms', color: 'var(--accent)' },
          { label: 'Queue Status', value: '3 active', color: 'var(--cyan)' },
          { label: 'Sync', value: 'Real-time', color: 'var(--purple)' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '8px 12px', textAlign: 'center', borderRight: i < 2 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: s.color, fontWeight: 500 }}>{s.value}</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.54rem', color: 'var(--text-muted)', marginTop: 1 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const badgeRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const line3Ref = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const statsRef = useRef(null)
  const dashRef = useRef(null)
  const glowRef1 = useRef(null)
  const glowRef2 = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.fromTo(badgeRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
      .fromTo(line1Ref.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo(line2Ref.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.45')
      .fromTo(line3Ref.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.45')
      .fromTo(subRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo(ctaRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .fromTo(statsRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .fromTo(dashRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
  }, [])

  return (
    <section className="grid-bg" style={{ minHeight: '100vh', paddingTop: 96, paddingBottom: 80, position: 'relative', overflow: 'hidden' }}>
      {/* Glow blobs */}
      <div ref={glowRef1} style={{ position: 'absolute', top: '10%', left: '5%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(37,211,102,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div ref={glowRef2} style={{ position: 'absolute', top: '20%', right: '-5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 lg:gap-10" style={{ position: 'relative', zIndex: 1 }}>

        {/* Left */}
        <div style={{ flex: 1, maxWidth: 560 }}>

          {/* Badge — squared editorial pill */}
          <div ref={badgeRef} style={{ marginBottom: 28 }}>
            <span className="mono-badge">
              ⚡ Real-Time · Queue-Backed
            </span>
          </div>

          {/* Heading — Playfair Display 700, -0.03em, line-height 1.0 */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            lineHeight: 1.0,
            marginBottom: 28,
            letterSpacing: '-0.03em',
          }}>
            <div ref={line1Ref} style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', color: 'var(--text-primary)', display: 'block' }}>
              Your Sales Team.
            </div>
            <div ref={line2Ref} className="glow-text" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', display: 'block', fontStyle: 'italic' }}>
              On WhatsApp.
            </div>
            <div ref={line3Ref} style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', color: 'var(--text-muted)', display: 'block', fontStyle: 'italic' }}>
              In Real Time.
            </div>
          </h1>

          {/* Subheading — DM Sans 300 light */}
          <p ref={subRef} style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 300,
            fontSize: '1rem',
            color: 'var(--text-dim)',
            lineHeight: 1.8,
            marginBottom: 36,
            maxWidth: 460,
          }}>
            FlowCRM is a production-grade CRM built on a TypeScript monorepo. BullMQ queues every message, Redis syncs state, Puppeteer handles WhatsApp, and Socket.IO delivers events instantly to your React UI.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-wrap gap-4" style={{ marginBottom: 44 }}>
            <button
              id="hero-cta-demo"
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Request Demo →
            </button>
            <a id="hero-cta-source" href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              View Source
            </a>
          </div>

          {/* Mini stats — DM Mono 11px uppercase */}
          <div ref={statsRef} className="flex flex-wrap gap-5">
            {[
              { label: '< 50ms API', icon: '⚡' },
              { label: '3 BullMQ Queues', icon: '📋' },
              { label: '100% TypeScript', icon: '🔷' },
            ].map((s) => (
              <div key={s.label} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 400,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dashboard card */}
        <div ref={dashRef} style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <DashboardCard />
        </div>
      </div>
    </section>
  )
}
