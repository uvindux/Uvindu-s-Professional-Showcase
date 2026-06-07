import ScrollReveal from './ScrollReveal'
import SectionLabel from './SectionLabel'

function Item({ dotChar, text, after = false }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 16,
        fontSize: 15,
        lineHeight: 1.5,
        color: after ? 'rgba(255,255,255,0.8)' : '#0c0c0b',
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          flexShrink: 0,
          marginTop: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 10,
          background: after ? 'rgba(255,255,255,0.12)' : '#e8e8e4',
          color: after ? 'rgba(255,255,255,0.6)' : '#5a5a54',
        }}
      >
        {dotChar}
      </div>
      <div style={{ fontWeight: 400 }}>{text}</div>
    </div>
  )
}

export default function BeforeAfter() {
  return (
    <section
      id="before-after"
      className="section-pad"
      style={{ background: '#f4f4f2', padding: '120px 48px' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 80 }}>
          <ScrollReveal>
            <SectionLabel>Transformation</SectionLabel>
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
              Before & after.
            </h2>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <div
            className="grid-2-to-1"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 2,
              borderRadius: 24,
              overflow: 'hidden',
            }}
          >
            {/* BEFORE */}
            <div
              style={{
                padding: '64px 56px',
                position: 'relative',
                background: '#fafaf9',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 40,
                  opacity: 0.4,
                }}
              >
                Before
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <Item dotChar="✕" text="Manual tasks eating 3+ hours a day" />
                <Item dotChar="✕" text="No website or a slow, outdated one" />
                <Item dotChar="✕" text="LinkedIn profile with zero traction" />
                <Item dotChar="✕" text="Overwhelmed learning to code alone" />
                <Item dotChar="✕" text="Career stalled with no clear next step" />
              </div>
              <div
                style={{
                  fontSize: 'clamp(40px, 5vw, 72px)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  marginTop: 48,
                  lineHeight: 1,
                  color: '#a8a8a0',
                  textDecoration: 'line-through',
                }}
              >
                Stuck.
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  marginTop: 6,
                  opacity: 0.4,
                }}
              >
                Where most people are
              </div>
            </div>

            {/* AFTER */}
            <div
              style={{
                padding: '64px 56px',
                position: 'relative',
                background: '#0c0c0b',
                color: '#fafaf9',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 40,
                  opacity: 0.4,
                }}
              >
                After
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <Item dotChar="✓" text="Automated systems running while you sleep" after />
                <Item dotChar="✓" text="Fast, professional site that converts" after />
                <Item dotChar="✓" text="LinkedIn bringing inbound opportunities" after />
                <Item dotChar="✓" text="Real skills built through guided projects" after />
                <Item dotChar="✓" text="Clear roadmap and momentum" after />
              </div>
              <div
                style={{
                  fontSize: 'clamp(40px, 5vw, 72px)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  marginTop: 48,
                  lineHeight: 1,
                  color: '#fafaf9',
                }}
              >
                Moving.
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  marginTop: 6,
                  opacity: 0.4,
                }}
              >
                Where my clients get to
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
