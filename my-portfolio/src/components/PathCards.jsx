import ScrollReveal from './ScrollReveal'
import SectionLabel from './SectionLabel'
import { useCardTilt } from '../hooks/useCardTilt'

function PathCard({ number, icon, title, desc, delay, target }) {
  const tilt = useCardTilt()
  const onClick = () => {
    const el = document.querySelector(target)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <ScrollReveal delay={delay}>
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        onClick={onClick}
        className="path-card"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 24,
          padding: '48px 40px',
          cursor: 'pointer',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="card-shimmer"
          style={{
            content: '""',
            position: 'absolute',
            inset: 0,
            borderRadius: 24,
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'rgba(255,255,255,0.25)',
              textTransform: 'uppercase',
              marginBottom: 40,
            }}
          >
            {number}
          </div>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 32,
              fontSize: 22,
            }}
          >
            {icon}
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
              color: '#fafaf9',
              marginBottom: 12,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 15,
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.6,
              fontWeight: 400,
            }}
          >
            {desc}
          </div>
          <div
            className="card-arrow"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              fontWeight: 600,
              color: 'rgba(255,255,255,0.35)',
              marginTop: 36,
              letterSpacing: '-0.01em',
            }}
          >
            Explore →
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function PathCards() {
  return (
    <section
      id="paths"
      className="section-pad"
      style={{
        background: '#0c0c0b',
        color: '#fafaf9',
        padding: '120px 48px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel dark>What are you looking for?</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
              color: '#fafaf9',
              textWrap: 'balance',
            }}
          >
            Choose your path.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p
            style={{
              color: 'rgba(255,255,255,0.45)',
              marginTop: 12,
              fontSize: 16,
            }}
          >
            Pick what fits you, and let's get started.
          </p>
        </ScrollReveal>

        <div
          className="grid-3-to-1"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
            marginTop: 64,
          }}
        >
          <PathCard
            number="01 / 03"
            icon="⚡"
            title="Build a Website with AI"
            desc="Launch fast. Automate smart. Get a production-ready site powered by modern AI tools."
            delay={0.1}
            target="#services"
          />
          <PathCard
            number="02 / 03"
            icon="🎓"
            title="Learn Web Development"
            desc="From basics to real projects. Structured mentorship for beginners and career changers."
            delay={0.2}
            target="#teaching"
          />
          <PathCard
            number="03 / 03"
            icon="🔗"
            title="LinkedIn & Career Guidance"
            desc="Build your personal brand and unlock opportunities. Land the roles you actually want."
            delay={0.3}
            target="#booking"
          />
        </div>
      </div>
    </section>
  )
}
