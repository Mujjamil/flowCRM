import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const inboundSteps = [
  { icon: '📱', label: 'Customer\nPhone' },
  { icon: '💚', label: 'WhatsApp\nServers' },
  { icon: '🤖', label: 'Puppeteer\nWorker' },
  { icon: '📦', label: 'BullMQ\n+ Redis' },
  { icon: '🍃', label: 'MongoDB' },
  { icon: '📡', label: 'Redis\nPub/Sub' },
  { icon: '⚛️', label: 'React UI' },
]

const outboundSteps = [
  { icon: '👤', label: 'Agent\nTypes' },
  { icon: '🚂', label: 'Express\nAPI' },
  { icon: '🍃', label: 'MongoDB' },
  { icon: '📤', label: 'outbound\nQueue' },
  { icon: '🔌', label: 'WaJS\nAdapter' },
  { icon: '💚', label: 'WhatsApp\nServers' },
  { icon: '🔔', label: 'Pub/Sub\n→ Socket' },
]

function PipelineVisualizer({ title, steps, id }) {
  const [activeStep, setActiveStep] = useState(-1)
  const [progress, setProgress] = useState(0)
  const [running, setRunning] = useState(false)
  const timeoutsRef = useRef([])

  const simulate = () => {
    if (running) return
    setRunning(true)
    setActiveStep(-1)
    setProgress(0)
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
    steps.forEach((_, i) => {
      const t = setTimeout(() => {
        setActiveStep(i)
        setProgress(Math.round(((i + 1) / steps.length) * 100))
        if (i === steps.length - 1) setTimeout(() => setRunning(false), 600)
      }, i * 500)
      timeoutsRef.current.push(t)
    })
  }

  return (
    <div id={id} style={{
      background: 'rgba(255,255,255,0.015)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 12,
      padding: '32px 32px 28px',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h3 style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 600,
            fontSize: '16px',
            color: 'var(--text-primary)',
            marginBottom: 4,
            letterSpacing: '-0.01em',
          }}>
            {title}
          </h3>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
            {steps.length} pipeline stages
          </span>
        </div>
        <button
          id={`${id}-simulate`}
          onClick={simulate}
          disabled={running}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '7px 16px',
            background: 'transparent',
            border: '1px solid rgba(37,211,102,0.3)',
            borderRadius: 6,
            color: 'var(--accent)',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '13px',
            cursor: running ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            opacity: running ? 0.7 : 1,
          }}
        >
          ▶ {running ? 'Simulating...' : 'Simulate'}
        </button>
      </div>

      {/* Progress bar — 1px fine line */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 1, marginBottom: 28, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: 'var(--accent)',
          boxShadow: '0 0 8px rgba(37,211,102,0.5)',
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Steps — connector is a thin line, not an arrow char */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 0, overflowX: 'auto', paddingBottom: 8 }}>
        {steps.map((step, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div className={`pipeline-node ${activeStep >= i ? 'active' : ''}`}>
              <div className="node-circle">{step.icon}</div>
              <div className="node-label" style={{ whiteSpace: 'pre-line' }}>{step.label}</div>
            </div>
            {i < steps.length - 1 && (
              <div className={`pipeline-arrow ${activeStep > i ? 'active' : ''}`}>
                <div className="arrow-line" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Active label */}
      <div style={{ marginTop: 16, height: 18 }}>
        {activeStep >= 0 && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', letterSpacing: '0.05em' }}>
            {'// '}{steps[activeStep]?.label.replace('\n', ' ')} processing...
          </span>
        )}
      </div>
    </div>
  )
}

export default function PipelineSection() {
  const headRef = useRef(null)
  const card1Ref = useRef(null)
  const card2Ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(headRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: headRef.current, start: 'top 85%' } }
    )
    gsap.fromTo(card1Ref.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: card1Ref.current, start: 'top 80%' } }
    )
    gsap.fromTo(card2Ref.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.1, scrollTrigger: { trigger: card2Ref.current, start: 'top 80%' } }
    )
  }, [])

  return (
    <section id="pipeline" style={{ padding: '110px 0', background: 'rgba(0,0,0,0.2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: 70 }}>
          <span className="mono-badge" style={{ marginBottom: 20, display: 'inline-block' }}>// pipeline</span>
          <h2 className="section-heading">
            Message flow,{' '}
            <span className="glow-text" style={{ fontStyle: 'italic' }}>visualized.</span>
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.95rem', color: 'var(--text-muted)', marginTop: 18, maxWidth: 480, margin: '18px auto 0', lineHeight: 1.75 }}>
            Watch how every WhatsApp message travels through the stack — from phone to React UI in milliseconds.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div ref={card1Ref}><PipelineVisualizer id="inbound-pipeline" title="Inbound Pipeline" steps={inboundSteps} /></div>
          <div ref={card2Ref}><PipelineVisualizer id="outbound-pipeline" title="Outbound Pipeline" steps={outboundSteps} /></div>
        </div>
      </div>
    </section>
  )
}
