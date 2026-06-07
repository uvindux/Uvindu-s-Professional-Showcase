import ScrollReveal from './ScrollReveal'
import SectionLabel from './SectionLabel'

function TeachingItem({ num, name, desc, delay, isFirst }) {
  return (
    <ScrollReveal delay={delay}>
      <div
        className="teaching-item"
        style={{
          padding: '32px 0',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          borderTop: isFirst ? '1px solid rgba(255,255,255,0.08)' : 'none',
          cursor: 'default',
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: 'rgba(255,255,255,0.25)',
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          {num}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: '#fafaf9',
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 14,
            color: 'rgba(255,255,255,0.45)',
            marginTop: 6,
            lineHeight: 1.6,
          }}
        >
          {desc}
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function Teaching() {
  const scrollToBooking = (e) => {
    e.preventDefault()
    const el = document.querySelector('#booking')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section
      id="teaching"
      className="section-pad"
      style={{ background: '#0c0c0b', padding: '120px 48px', color: '#fafaf9' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel dark>Teaching & Mentoring</SectionLabel>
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
            I teach the way
            <br />I wish I was taught.
          </h2>
        </ScrollReveal>

        <div
          className="grid-2-to-1"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            marginTop: 80,
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <TeachingItem
              num="01"
              name="Project-Based Learning"
              desc="No tutorials. Real projects from day one. You learn by building something that matters to you."
              delay={0}
              isFirst
            />
            <TeachingItem
              num="02"
              name="Personalized Pace"
              desc="No one-size-fits-all curriculum. We move as fast as you're ready to go."
              delay={0.1}
            />
            <TeachingItem
              num="03"
              name="Career-Oriented Roadmap"
              desc="Every lesson is tied to an outcome: a skill you can show, a project you can ship, a role you can land."
              delay={0.2}
            />
            <TeachingItem
              num="04"
              name="Ongoing Support"
              desc="Questions between sessions? I'm reachable. Learning shouldn't pause until next week."
              delay={0.3}
            />
          </div>

          <ScrollReveal
            delay={0.2}
            className="teaching-quote-sticky"
            style={{ position: 'sticky', top: 120 }}
          >
            <blockquote
              style={{
                fontSize: 'clamp(28px, 3.5vw, 44px)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 1.15,
                color: '#fafaf9',
                textWrap: 'balance',
              }}
            >
              "The best investment I made was{' '}
              <span
                style={{
                  color: 'rgba(255,255,255,0.3)',
                  fontStyle: 'normal',
                  position: 'relative',
                  display: 'inline-block',
                }}
              >
                an hour a week
              </span>{' '}
              with someone who'd already been where I was going."
            </blockquote>
            <div
              style={{
                fontSize: 14,
                color: 'rgba(255,255,255,0.3)',
                marginTop: 32,
                fontWeight: 500,
                letterSpacing: '-0.01em',
              }}
            >
              — What clients say after six weeks
            </div>
            <div style={{ marginTop: 48 }}>
              <a
                href="#booking"
                onClick={scrollToBooking}
                className="btn-primary"
              >
                Start learning →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
