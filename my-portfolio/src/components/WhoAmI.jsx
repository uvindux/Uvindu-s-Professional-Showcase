import ScrollReveal from './ScrollReveal'
import SectionLabel from './SectionLabel'
import { COUNTRIES } from '../data/countries'

const METRICS = [
  { num: '20+', label: 'Countries served' },
  { num: '100+', label: 'Clients helped' },
  { num: '20+', label: 'Websites shipped' },
  { num: '10+', label: 'LinkedIn workshops' },
]

export default function WhoAmI() {
  const scrollToBooking = (e) => {
    e.preventDefault()
    const el = document.querySelector('#booking')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="who"
      className="section-pad"
      style={{
        padding: '120px 48px',
        background: '#fafaf9',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          className="grid-2-to-1"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.85fr 1.15fr',
            gap: 80,
            alignItems: 'center',
          }}
        >
          {/* Photo column */}
          <ScrollReveal>
            <div
              style={{
                position: 'relative',
                aspectRatio: '4 / 5',
                borderRadius: 28,
                overflow: 'hidden',
                background: '#e8e8e4',
                boxShadow:
                  '0 24px 64px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)',
                transform: 'rotate(-1.5deg)',
                transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(0deg)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'rotate(-1.5deg)')}
            >
              <img
                src="/avatar.jpeg"
                alt="Uvindu — developer, educator, brand strategist"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                draggable={false}
                onError={(e) => {
                  e.currentTarget.parentElement.style.display = 'none'
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 25%',
                  display: 'block',
                  userSelect: 'none',
                }}
              />
              {/* Frame accent */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 28,
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18)',
                  pointerEvents: 'none',
                }}
              />
            </div>
            {/* Decorative geometric backdrop */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: 200,
                height: 200,
                borderRadius: '50%',
                border: '1px solid rgba(0,0,0,0.06)',
                left: -60,
                top: '20%',
                pointerEvents: 'none',
                zIndex: -1,
              }}
            />
          </ScrollReveal>

          {/* Text column */}
          <div>
            <ScrollReveal>
              <SectionLabel>About me</SectionLabel>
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
                Hi, I'm Uvindu.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <p
                style={{
                  fontSize: 17,
                  color: '#5a5a54',
                  lineHeight: 1.7,
                  marginTop: 28,
                  maxWidth: '54ch',
                }}
              >
                I help people build, automate, and grow. For the past few years
                I've worked with founders, students, and career-changers across
                20+ countries — shipping websites, automating client workflows,
                rewriting LinkedIn brands, and teaching the skills to keep it
                all running long after the project ends.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <p
                style={{
                  fontSize: 17,
                  color: '#5a5a54',
                  lineHeight: 1.7,
                  marginTop: 16,
                  maxWidth: '54ch',
                }}
              >
                My belief is simple: most of what holds people back isn't
                talent — it's leverage. Better tools, clearer positioning, the
                right next step. That's where I come in.
              </p>
            </ScrollReveal>

            {/* Metrics */}
            <ScrollReveal delay={0.34}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 0,
                  marginTop: 56,
                  borderTop: '1px solid #e8e8e4',
                  borderBottom: '1px solid #e8e8e4',
                }}
                className="metrics-grid"
              >
                {METRICS.map((m, i) => (
                  <div
                    key={m.label}
                    style={{
                      padding: '28px 16px 28px 0',
                      borderLeft: i === 0 ? 'none' : '1px solid #e8e8e4',
                      paddingLeft: i === 0 ? 0 : 24,
                    }}
                    className="metric-cell"
                  >
                    <div
                      style={{
                        fontSize: 'clamp(28px, 3vw, 40px)',
                        fontWeight: 900,
                        letterSpacing: '-0.04em',
                        lineHeight: 1,
                      }}
                    >
                      {m.num}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: '#5a5a54',
                        fontWeight: 500,
                        marginTop: 8,
                        letterSpacing: '-0.005em',
                      }}
                    >
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Country flags row */}
            <ScrollReveal delay={0.42}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  marginTop: 28,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: '#a8a8a0',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  Including
                </span>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {COUNTRIES.slice(0, 12).map((c) => (
                    <img
                      key={c.code}
                      src={`https://flagcdn.com/24x18/${c.code}.png`}
                      srcSet={`https://flagcdn.com/48x36/${c.code}.png 2x`}
                      alt={c.name}
                      title={c.name}
                      width={24}
                      height={18}
                      loading="lazy"
                      decoding="async"
                      style={{
                        borderRadius: 3,
                        display: 'block',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
                      }}
                    />
                  ))}
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#5a5a54',
                      alignSelf: 'center',
                      marginLeft: 4,
                    }}
                  >
                    + more
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal delay={0.5}>
              <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="#booking" onClick={scrollToBooking} className="btn-primary">
                  Let's talk →
                </a>
                <a href="#projects" className="btn-secondary">
                  See my work
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
