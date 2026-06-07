import ScrollReveal from './ScrollReveal'

export default function Booking({
  badge = 'Free consultation',
  title = "Let's talk.",
  sub = "30 minutes. No pressure. We'll figure out exactly where you are, where you want to go, and how I can help.",
  ctaLabel = 'Book a Free Call →',
  note = 'Usually responds within 24 hours',
}) {
  return (
    <section
      id="booking"
      className="section-pad"
      style={{
        padding: '160px 48px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,0,0,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 720, margin: '0 auto' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#0c0c0b',
            color: '#fafaf9',
            padding: '6px 16px',
            borderRadius: '100px',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: 32,
          }}
        >
          {badge}
        </div>
        <ScrollReveal>
          <h2
            style={{
              fontSize: 'clamp(44px, 7vw, 96px)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              marginBottom: 28,
              textWrap: 'balance',
            }}
          >
            {title}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p
            style={{
              fontSize: 17,
              color: '#5a5a54',
              lineHeight: 1.6,
              marginBottom: 48,
              fontWeight: 400,
            }}
          >
            {sub}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <a href="#" className="btn-booking">
            {ctaLabel}
          </a>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <p
            style={{
              fontSize: 13,
              color: '#a8a8a0',
              marginTop: 20,
              fontWeight: 500,
            }}
          >
            {note}
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
