import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const pills = [
  { name: 'React 18', cat: 'Frontend', color: '#61dafb' },
  { name: 'TypeScript', cat: 'Language', color: '#3178c6' },
  { name: 'Vite', cat: 'Bundler', color: '#646cff' },
  { name: 'Node.js', cat: 'Runtime', color: '#68a063' },
  { name: 'Express 5', cat: 'API', color: '#999' },
  { name: 'MongoDB', cat: 'Database', color: '#00ed64' },
  { name: 'Redis', cat: 'Cache', color: '#dc382d' },
  { name: 'BullMQ', cat: 'Queues', color: '#e056fd' },
  { name: 'Socket.IO', cat: 'Realtime', color: '#25d366' },
  { name: 'Puppeteer', cat: 'Automation', color: '#00d4ff' },
  { name: 'Mongoose', cat: 'ORM', color: '#880000' },
  { name: 'Zod', cat: 'Validation', color: '#3068b7' },
  { name: 'JWT', cat: 'Auth', color: '#fb923c' },
  { name: 'Helmet', cat: 'Security', color: '#f472b6' },
  { name: 'ESModules', cat: 'Module', color: '#a78bfa' },
]

const archCards = [
  {
    title: 'BullMQ Worker Queues',
    color: '#a78bfa',
    desc: 'Four dedicated queues handle every async operation — inbound messages, outbound sends, welcome automations, and daily cron scans.',
    code: `// Queue definitions
const inboundQueue  = new Queue("inbound-messages")
const outboundQueue = new Queue("outbound-messages")
const welcomeQueue  = new Queue("welcome-automation")
const cronQueue     = new Queue("lost-leads-cron")

// Cron pattern (2 AM daily)
repeat: { cron: "0 2 * * *" }`,
  },
  {
    title: 'Redis Pub/Sub Bridge',
    color: '#00d4ff',
    desc: 'Workers publish processed events to Redis channels. The Express server subscribes and emits to connected Socket.IO clients instantly.',
    code: `// Worker publishes processed message
await publisher.publish("chat:new", JSON.stringify(msg))

// Express subscribes and forwards
subscriber.on("message", (channel, data) => {
  io.to(data.leadId).emit("message:new", JSON.parse(data))
})

// Client socket listens
socket.on("message:new", updateChatUI)`,
  },
  {
    title: 'Puppeteer WhatsApp Emulation',
    color: '#34d399',
    desc: 'Puppeteer runs a headless WhatsApp Web session. Every incoming message is intercepted and queued via BullMQ for processing.',
    code: `// WhatsApp client event → BullMQ
client.on("message", async (msg) => {
  const lead = await Lead.findOrCreate(msg.from)
  
  await inboundQueue.add("process-message", {
    leadId: lead._id,
    content: msg.body,
    timestamp: Date.now(),
  })
})`,
  },
]

export default function TechStack() {
  const headRef = useRef(null)
  const pillsRef = useRef(null)
  const pillEls = useRef([])
  const cardRefs = useRef([])

  useEffect(() => {
    gsap.fromTo(headRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: headRef.current, start: 'top 85%' } }
    )

    gsap.fromTo(pillsRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
        scrollTrigger: {
          trigger: pillsRef.current, start: 'top 80%',
          onEnter: () => {
            pillEls.current.forEach((el) => {
              if (!el) return
              const amplitude = -8 + Math.random() * 16
              gsap.to(el, { y: amplitude, repeat: -1, yoyo: true, ease: 'sine.inOut', duration: 1.5 + Math.random() * 1.5 })
            })
          },
        },
      }
    )

    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: i * 0.1, scrollTrigger: { trigger: card, start: 'top 80%' } }
      )
    })
  }, [])

  return (
    <section id="tech-stack" style={{ padding: '110px 0', position: 'relative' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: 70 }}>
          <span className="mono-badge" style={{ marginBottom: 20, display: 'inline-block' }}>// tech-stack</span>
          <h2 className="section-heading">
            Built with the{' '}
            <span className="glow-text" style={{ fontStyle: 'italic' }}>right tools.</span>
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: 'var(--text-muted)', marginTop: 18, maxWidth: 460, margin: '18px auto 0', lineHeight: 1.75 }}>
            15 production technologies, each chosen for performance, type-safety, and real-time capability.
          </p>
        </div>

        {/* Part A: Floating tech pills — border-radius 6px, editorial */}
        <div ref={pillsRef} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 70 }}>
          {pills.map((pill, i) => (
            <div
              key={i}
              id={`tech-pill-${pill.name.toLowerCase().replace(/\s/g, '-')}`}
              ref={el => pillEls.current[i] = el}
              className="tech-pill"
            >
              <div className="tech-dot" style={{ background: pill.color }} />
              <span style={{ color: 'var(--text-primary)', fontWeight: 400 }}>{pill.name}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>· {pill.cat}</span>
            </div>
          ))}
        </div>

        {/* Part B: Architecture cards */}
        <div id="architecture" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {archCards.map((card, i) => (
            <div
              key={i}
              id={`arch-card-${i}`}
              ref={el => cardRefs.current[i] = el}
              className="card-hover"
              style={{
                background: 'rgba(255,255,255,0.015)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderTop: `1px solid ${card.color}`,
                borderRadius: 10,
                padding: '28px 26px',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderLeftColor = card.color
                e.currentTarget.style.borderLeftWidth = '2px'
                e.currentTarget.style.background = 'rgba(255,255,255,0.028)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderLeftColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.borderLeftWidth = '1px'
                e.currentTarget.style.background = 'rgba(255,255,255,0.015)'
              }}
            >
              <h3 style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '15px',
                color: card.color,
                marginBottom: 10,
                letterSpacing: '-0.01em',
              }}>
                {card.title}
              </h3>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                fontSize: '13px',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: 18,
              }}>
                {card.desc}
              </p>
              {/* Code block — near-black bg */}
              <div className="code-block">
                {card.code.split('\n').map((line, j) => (
                  <div key={j} style={{
                    color: line.trim().startsWith('//') ? 'var(--text-muted)' :
                      line.includes('Queue') || line.includes('publisher') || line.includes('subscriber') ? '#00d4ff' :
                      line.includes('"') && !line.trim().startsWith('//') ? '#34d399' :
                      'var(--text-dim)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    fontWeight: 400,
                    lineHeight: 1.85,
                    whiteSpace: 'pre',
                  }}>
                    {line || ' '}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
