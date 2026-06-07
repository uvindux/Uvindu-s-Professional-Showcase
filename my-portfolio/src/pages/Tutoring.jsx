import ScrollReveal from '../components/ScrollReveal'
import SectionLabel from '../components/SectionLabel'
import Booking from '../components/Booking'
import Footer from '../components/Footer'

function PageHero() {
  const scrollTo = (e, hash) => {
    e.preventDefault()
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <div style={{ background: '#fafaf9' }}>
      <div
        className="page-hero-pad"
        style={{ padding: '160px 48px 100px', maxWidth: 1200, margin: '0 auto' }}
      >
        <ScrollReveal>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#f4f4f2',
              border: '1px solid #e8e8e4',
              padding: '6px 16px',
              borderRadius: '100px',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#5a5a54',
              marginBottom: 28,
            }}
          >
            1:1 Web Development Tutoring
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1
            className="page-hero-title-sm"
            style={{
              fontSize: 'clamp(52px, 7.5vw, 108px)',
              fontWeight: 900,
              letterSpacing: '-0.045em',
              lineHeight: 0.92,
              textWrap: 'balance',
              maxWidth: '16ch',
            }}
          >
            Learn faster. Build sooner. Get unstuck.
          </h1>
        </ScrollReveal>
        <div
          className="page-hero-row-mobile"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            alignItems: 'end',
            marginTop: 48,
          }}
        >
          <div>
            <ScrollReveal delay={0.2}>
              <p
                style={{
                  fontSize: 18,
                  color: '#5a5a54',
                  lineHeight: 1.7,
                  maxWidth: '46ch',
                }}
              >
                Whether you're brand new to coding or stuck trying to level up, I'll meet you exactly where you are and move at your pace.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  marginTop: 36,
                  flexWrap: 'wrap',
                }}
              >
                <a
                  href="#booking"
                  className="btn-primary"
                  onClick={(e) => scrollTo(e, '#booking')}
                >
                  Book a Free Call →
                </a>
                <a
                  href="#process"
                  className="btn-secondary"
                  onClick={(e) => scrollTo(e, '#process')}
                >
                  See How It Works
                </a>
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal
            delay={0.2}
            className="hero-stat-col-mobile"
            style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
          >
            <div style={{ borderLeft: '2px solid #e8e8e4', paddingLeft: 24 }}>
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                }}
              >
                120+
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#5a5a54',
                  fontWeight: 500,
                  marginTop: 4,
                }}
              >
                students taught
              </div>
            </div>
            <div style={{ borderLeft: '2px solid #e8e8e4', paddingLeft: 24 }}>
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                }}
              >
                98%
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#5a5a54',
                  fontWeight: 500,
                  marginTop: 4,
                }}
              >
                satisfaction rate
              </div>
            </div>
            <div style={{ borderLeft: '2px solid #e8e8e4', paddingLeft: 24 }}>
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                }}
              >
                6 weeks
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#5a5a54',
                  fontWeight: 500,
                  marginTop: 4,
                }}
              >
                average to first real project
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}

function Philosophy() {
  const principles = [
    {
      n: '01',
      title: 'Project-Based',
      desc:
        "We build real things from day one. No toy examples. Projects you'll actually put in your portfolio.",
    },
    {
      n: '02',
      title: 'Your Pace',
      desc:
        'Some weeks we sprint. Some weeks we review. The curriculum bends to you, not the other way.',
    },
    {
      n: '03',
      title: 'Career Aware',
      desc:
        'Every skill we cover is tied to what employers actually want to see in 2024 and beyond.',
    },
    {
      n: '04',
      title: 'Always Reachable',
      desc:
        "Stuck between sessions? Message me. Learning doesn't stop at the end of a Zoom call.",
    },
  ]
  return (
    <section
      className="section-pad"
      style={{ background: '#0c0c0b', padding: '100px 48px', color: '#fafaf9' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel dark>My Approach</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2
            style={{
              color: '#fafaf9',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
              textWrap: 'balance',
            }}
          >
            I teach the way I wish I was taught.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p
            style={{
              fontSize: 16,
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.7,
              maxWidth: '50ch',
              marginTop: 28,
            }}
          >
            Most coding courses throw information at you. I build with you — diagnosing exactly where you're stuck, then unlocking the next level.
          </p>
        </ScrollReveal>
        <div
          className="grid-2-to-1"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
            marginTop: 56,
          }}
        >
          {principles.map((p, i) => (
            <ScrollReveal key={p.n} delay={(i % 2) * 0.1}>
              <div
                style={{
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  padding: 32,
                  height: '100%',
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: 'rgba(255,255,255,0.25)',
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  {p.n}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    color: '#fafaf9',
                    marginBottom: 10,
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.65,
                  }}
                >
                  {p.desc}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Curriculum() {
  const items = [
    {
      n: '01',
      title: 'The Foundations',
      desc:
        'HTML, CSS, JavaScript, how the web works, responsive design, Git basics, VS Code workflow.',
    },
    {
      n: '02',
      title: 'Building Real Things',
      desc:
        'React, component thinking, state management, APIs and fetching data, routing, real project planning.',
    },
    {
      n: '03',
      title: 'Career & Beyond',
      desc:
        'Portfolio building, GitHub presence, job application strategy, technical interview prep, freelancing basics.',
    },
  ]
  return (
    <section className="section-pad" style={{ padding: '100px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Curriculum</SectionLabel>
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
            From zero to shipping.
          </h2>
        </ScrollReveal>
        <div
          className="grid-3-to-1"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 2,
            background: '#e8e8e4',
            borderRadius: 24,
            overflow: 'hidden',
            marginTop: 64,
          }}
        >
          {items.map((it, i) => (
            <ScrollReveal key={it.n} delay={i * 0.1}>
              <div
                className="what-item"
                style={{ background: '#fafaf9', padding: '44px 40px', height: '100%' }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#d0d0c8',
                    marginBottom: 24,
                  }}
                >
                  {it.n}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    marginBottom: 12,
                  }}
                >
                  {it.title}
                </div>
                <div style={{ fontSize: 14, color: '#5a5a54', lineHeight: 1.65 }}>
                  {it.desc}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function StudentResults() {
  const items = [
    { num: '120+', label: 'students taught' },
    { num: '6 weeks', label: 'to first portfolio project' },
    { num: '98%', label: 'would recommend' },
    { num: '3×', label: 'faster than self-teaching alone' },
  ]
  return (
    <section
      className="section-pad"
      style={{ padding: '100px 48px', background: '#f4f4f2' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Student Results</SectionLabel>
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
            Real outcomes.
          </h2>
        </ScrollReveal>
        <div
          className="grid-4-to-2 grid-4-to-2-sm"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 2,
            background: '#e8e8e4',
            borderRadius: 20,
            overflow: 'hidden',
            marginTop: 64,
          }}
        >
          {items.map((it, i) => (
            <ScrollReveal key={it.label} delay={i * 0.1}>
              <div
                style={{
                  background: '#fafaf9',
                  padding: '40px 32px',
                  textAlign: 'center',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    letterSpacing: '-0.045em',
                    lineHeight: 1,
                  }}
                >
                  {it.num}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: '#5a5a54',
                    fontWeight: 500,
                    marginTop: 6,
                    lineHeight: 1.4,
                  }}
                >
                  {it.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    {
      n: 'Step 01',
      title: 'Free Intro Call',
      desc:
        'We meet for 30 minutes, talk through your goals, assess your current level, and build a game plan.',
    },
    {
      n: 'Step 02',
      title: 'Weekly Sessions',
      desc:
        '60-90 minute 1:1 video sessions. Screen-sharing, live coding, real feedback.',
    },
    {
      n: 'Step 03',
      title: 'In Between',
      desc:
        'Exercises, mini-projects, and async support. You stay in momentum even between sessions.',
    },
  ]
  return (
    <section id="process" className="section-pad" style={{ padding: '100px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>The Process</SectionLabel>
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
            Simple, structured, effective.
          </h2>
        </ScrollReveal>
        <div
          className="grid-3-to-1"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 2,
            background: '#e8e8e4',
            borderRadius: 24,
            overflow: 'hidden',
            marginTop: 64,
          }}
        >
          {steps.map((s, i) => (
            <ScrollReveal key={s.n} delay={i * 0.1}>
              <div
                className="what-item"
                style={{
                  background: '#fafaf9',
                  padding: '40px 32px',
                  position: 'relative',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#d0d0c8',
                    marginBottom: 32,
                  }}
                >
                  {s.n}
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    marginBottom: 10,
                  }}
                >
                  {s.title}
                </div>
                <div style={{ fontSize: 14, color: '#5a5a54', lineHeight: 1.65 }}>
                  {s.desc}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const items = [
    {
      quote:
        "I'd tried 3 online courses before this. Nothing clicked until I worked with someone who could actually see where I was going wrong in real time.",
      name: 'Alex R.',
      role: 'Career Changer',
    },
    {
      quote:
        'Went from knowing nothing to deploying my first React app in 7 weeks. The pace was perfect — challenging but never overwhelming.',
      name: 'Diana L.',
      role: 'Bootcamp Dropout',
    },
    {
      quote:
        "I was trying to learn while working full time. The async support between sessions meant I wasn't blocked for days when I hit a wall.",
      name: 'Marcus O.',
      role: 'Marketing Manager → Dev',
    },
  ]
  return (
    <section
      className="section-pad"
      style={{ padding: '100px 48px', background: '#f4f4f2' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Student Feedback</SectionLabel>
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
            Hear from students.
          </h2>
        </ScrollReveal>
        <div
          className="grid-3-to-2 grid-3-to-1-sm"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
            marginTop: 64,
          }}
        >
          {items.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <div
                className="test-card"
                style={{
                  background: '#fafaf9',
                  borderRadius: 20,
                  padding: '36px 32px',
                  border: '1px solid #e8e8e4',
                  height: '100%',
                }}
              >
                <div
                  className="test-quote"
                  style={{ fontSize: 16, lineHeight: 1.65, color: '#0c0c0b' }}
                >
                  {t.quote}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    marginTop: 28,
                    paddingTop: 24,
                    borderTop: '1px solid #e8e8e4',
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: '#e8e8e4',
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: '#5a5a54',
                        fontWeight: 500,
                        marginTop: 2,
                      }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Tutoring() {
  return (
    <>
      <PageHero />
      <Philosophy />
      <Curriculum />
      <StudentResults />
      <HowItWorks />
      <Testimonials />
      <Booking
        badge="Start Learning"
        title="Book a session."
        sub="First call is free. No commitment. We'll map out exactly what you need to learn and how long it'll take."
        ctaLabel="Book a Free Call →"
        note="Google Meet or Zoom · Flexible scheduling · 20+ countries served"
      />
      <Footer />
    </>
  )
}
