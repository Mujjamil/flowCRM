import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: '⚡',
    category: 'REAL-TIME',
    title: 'Real-Time Inbox',
    desc: 'Socket.IO delivers every WhatsApp message to your dashboard in under 50ms. Zero polling — pure event-driven architecture.',
    tag: 'Socket.IO',
    color: '#25d366',
  },
  {
    icon: '🧠',
    category: 'AI',
    title: 'Auto Lead Classifier',
    desc: 'AI intent engine automatically scores and categorizes incoming leads as hot, warm, or cold based on message content and behavior.',
    tag: 'AI Intent Engine',
    color: '#00d4ff',
  },
  {
    icon: '📋',
    category: 'PIPELINE',
    title: 'Kanban Pipeline',
    desc: 'Drag-and-drop lead pipeline with stages: New → Contacted → Qualified → Proposal → Won. Synced across all agents in real-time.',
    tag: 'Drag-and-Drop',
    color: '#a78bfa',
  },
  {
    icon: '💬',
    category: 'AUTOMATION',
    title: 'Welcome Automation',
    desc: 'BullMQ queues a delayed welcome message 1 second after every new lead creation — no manual follow-up required.',
    tag: 'BullMQ · 1s delay',
    color: '#fb923c',
  },
  {
    icon: '🔄',
    category: 'SYNC',
    title: 'Chat History Sync',
    desc: 'Redis distributed lock ensures only one worker syncs chat history at a time. 200ms throttle prevents API flood on Puppeteer.',
    tag: 'Redis lock · 200ms',
    color: '#34d399',
  },
  {
    icon: '📅',
    category: 'CRON',
    title: 'Lost Leads Cron',
    desc: 'A daily 2 AM cron job scans for leads inactive for 14+ days and flags them as "Lost" — keeping your pipeline clean automatically.',
    tag: '2 AM daily scan',
    color: '#f472b6',
  },
]

export default function Features() {
  const headRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    gsap.fromTo(headRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: headRef.current, start: 'top 85%' } }
    )
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: i * 0.1, scrollTrigger: { trigger: card, start: 'top 80%' } }
      )
    })
  }, [])

  return (
    <section id="features" style={{ padding: '110px 0', position: 'relative' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: 70 }}>
          <span className="mono-badge" style={{ marginBottom: 20, display: 'inline-block' }}>// features</span>
          <h2 className="section-heading">
            Everything your team needs.<br />
            <span className="glow-text" style={{ fontStyle: 'italic' }}>Nothing they don't.</span>
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: 'var(--text-muted)', marginTop: 18, maxWidth: 500, margin: '18px auto 0', lineHeight: 1.75 }}>
            Six production-ready features — each backed by a dedicated BullMQ queue, Redis layer, and real-time Socket.IO event.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => (
            <div
              key={i}
              ref={el => cardRefs.current[i] = el}
              id={`feature-card-${i}`}
              className="card-hover"
              style={{
                background: 'rgba(255,255,255,0.018)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderLeft: `2px solid ${feat.color}99`,
                borderRadius: 10,
                padding: '32px 28px',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.035)'
                e.currentTarget.style.borderLeftColor = feat.color
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.018)'
                e.currentTarget.style.borderLeftColor = `${feat.color}99`
              }}
            >
              {/* Icon — bare, no container box */}
              <div style={{ fontSize: '1.6rem', marginBottom: 16, lineHeight: 1 }}>
                {feat.icon}
              </div>

              {/* Category label */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                marginBottom: 10,
              }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: feat.color, flexShrink: 0 }} />
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  fontWeight: 400,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}>
                  {feat.category}
                </span>
              </div>

              {/* Title — DM Sans 600 */}
              <h3 style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '17px',
                color: 'var(--text-primary)',
                marginBottom: 12,
                letterSpacing: '-0.01em',
                lineHeight: 1.3,
              }}>
                {feat.title}
              </h3>

              {/* Description */}
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                fontSize: '13px',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: 22,
              }}>
                {feat.desc}
              </p>

              {/* Tag pill — editorial: bordered, squared, no fill */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '3px 10px',
                border: `1px solid ${feat.color}4d`,
                borderRadius: 4,
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 400,
                color: `${feat.color}cc`,
                letterSpacing: '0.04em',
              }}>
                {feat.tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
