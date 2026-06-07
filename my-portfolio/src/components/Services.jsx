import ScrollReveal from './ScrollReveal'
import SectionLabel from './SectionLabel'

function ServiceShape({ kind }) {
  const baseStyle = { width: 40, height: 40, marginBottom: 28 }
  switch (kind) {
    case 'circle':
      return <div style={{ ...baseStyle, background: '#0c0c0b', borderRadius: '50%' }} />
    case 'square':
      return <div style={{ ...baseStyle, background: '#0c0c0b', borderRadius: 8 }} />
    case 'ring':
      return (
        <div
          style={{
            ...baseStyle,
            border: '2.5px solid #0c0c0b',
            borderRadius: '50%',
            background: 'transparent',
          }}
        />
      )
    case 'diamond':
      return (
        <div
          style={{
            background: '#0c0c0b',
            borderRadius: 4,
            transform: 'rotate(45deg)',
            width: 32,
            height: 32,
            marginBottom: 28,
            marginTop: 4,
            marginLeft: 4,
          }}
        />
      )
    case 'pill':
      return (
        <div
          style={{
            background: '#0c0c0b',
            borderRadius: '100px',
            height: 24,
            width: 48,
            marginBottom: 28,
            marginTop: 8,
          }}
        />
      )
    case 'cross':
      return <div className="service-shape-cross" />
    default:
      return null
  }
}

function ServiceItem({ shape, name, desc, delay }) {
  return (
    <ScrollReveal delay={delay}>
      <div
        className="service-item"
        style={{
          background: '#fafaf9',
          padding: '40px 36px',
          cursor: 'default',
          height: '100%',
        }}
      >
        <ServiceShape kind={shape} />
        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: 10,
          }}
        >
          {name}
        </div>
        <div style={{ fontSize: 14, color: '#5a5a54', lineHeight: 1.6 }}>
          {desc}
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function Services() {
  return (
    <section className="section-pad" style={{ padding: '120px 48px' }}>
      <div id="services" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          className="grid-2-to-1"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            alignItems: 'end',
            marginBottom: 80,
          }}
        >
          <div>
            <ScrollReveal>
              <SectionLabel>Services</SectionLabel>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2
                style={{
                  fontSize: 'clamp(36px, 5vw, 64px)',
                  fontWeight: 800,
                  letterSpacing: '-0.035em',
                  lineHeight: 1.05,
                  textWrap: 'balance',
                }}
              >
                Everything you need to grow.
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <p
              style={{
                fontSize: 16,
                color: '#5a5a54',
                lineHeight: 1.7,
                fontWeight: 400,
              }}
            >
              A focused set of services designed to move you forward — whether you're building a product, learning a skill, or leveling up your career.
            </p>
          </ScrollReveal>
        </div>

        <div
          className="grid-3-to-2 grid-3-to-1-sm"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 1,
            background: '#e8e8e4',
            borderRadius: 20,
            overflow: 'hidden',
          }}
        >
          <ServiceItem
            shape="circle"
            name="Web Development"
            desc="Custom websites and web apps, built clean and fast from the ground up."
            delay={0}
          />
          <ServiceItem
            shape="ring"
            name="AI Automation"
            desc="Automate repetitive work. Connect your tools. Reclaim your time."
            delay={0.1}
          />
          <ServiceItem
            shape="diamond"
            name="1:1 Tutoring"
            desc="Hands-on learning sessions tailored to where you are and where you're going."
            delay={0.2}
          />
          <ServiceItem
            shape="square"
            name="Career Coaching"
            desc="Strategy for navigating the job market, pivoting industries, or getting promoted."
            delay={0.1}
          />
          <ServiceItem
            shape="pill"
            name="LinkedIn Optimization"
            desc="Profile rewrites, content strategy, and positioning that gets you found."
            delay={0.2}
          />
          <ServiceItem
            shape="cross"
            name="Strategy Sessions"
            desc="One focused call to unstick whatever's holding you back."
            delay={0.3}
          />
        </div>
      </div>
    </section>
  )
}
