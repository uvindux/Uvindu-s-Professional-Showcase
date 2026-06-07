import ScrollReveal from '../components/ScrollReveal'
import SectionLabel from '../components/SectionLabel'
import Booking from '../components/Booking'
import Footer from '../components/Footer'
import { useDragScroll } from '../hooks/useDragScroll'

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
            LinkedIn & Personal Brand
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
            Get found. Get hired. Get results.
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
                Transform your LinkedIn from a digital resume into a lead-generating, opportunity-attracting machine.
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
                  Optimize My Profile →
                </a>
                <a
                  href="#results"
                  className="btn-secondary"
                  onClick={(e) => scrollTo(e, '#results')}
                >
                  See Results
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
                48×
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#5a5a54',
                  fontWeight: 500,
                  marginTop: 4,
                }}
              >
                average profile view increase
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
                3 weeks
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#5a5a54',
                  fontWeight: 500,
                  marginTop: 4,
                }}
              >
                average time to see results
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
                200+
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#5a5a54',
                  fontWeight: 500,
                  marginTop: 4,
                }}
              >
                profiles optimized
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}

function WhyLinkedIn() {
  const facts = [
    {
      stat: '900M+',
      text: 'professionals are on LinkedIn right now',
    },
    {
      stat: 'Top 1%',
      text: 'of profiles get 40× more opportunities than the bottom 50%',
    },
    {
      stat: '87%',
      text: 'of recruiters use LinkedIn as their primary candidate search tool',
    },
  ]
  return (
    <section
      className="section-pad"
      style={{ padding: '100px 48px', background: '#0c0c0b', color: '#fafaf9' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel dark>Why LinkedIn</SectionLabel>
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
            Your next opportunity is already on LinkedIn. You just need to be findable.
          </h2>
        </ScrollReveal>
        <div
          className="why-grid-mobile"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            marginTop: 72,
            alignItems: 'start',
          }}
        >
          <ScrollReveal
            delay={0.1}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            {facts.map((f) => (
              <div
                key={f.stat}
                className="why-fact"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding: '28px 32px',
                }}
              >
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    color: '#fafaf9',
                    lineHeight: 1,
                  }}
                >
                  {f.stat}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: 'rgba(255,255,255,0.45)',
                    marginTop: 6,
                    lineHeight: 1.55,
                  }}
                >
                  {f.text}
                </div>
              </div>
            ))}
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <blockquote
              style={{
                fontSize: 'clamp(24px, 3vw, 38px)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 1.2,
                color: '#fafaf9',
                textWrap: 'balance',
              }}
            >
              "LinkedIn is the most underleveraged career tool most people have. A great profile doesn't just look impressive —{' '}
              <span style={{ color: 'rgba(255,255,255,0.28)', fontStyle: 'normal' }}>
                it works for you while you sleep.
              </span>
              "
            </blockquote>
            <p
              style={{
                fontSize: 16,
                color: 'rgba(255,255,255,0.45)',
                lineHeight: 1.7,
                marginTop: 28,
              }}
            >
              Most people set it and forget it. I help you treat LinkedIn like the asset it actually is.
            </p>
            <div style={{ marginTop: 36 }}>
              <a href="#booking" className="btn-white">
                Start Optimizing →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function WhatIDo() {
  const items = [
    {
      n: '01',
      title: 'Profile Rewrite',
      desc:
        'Your headline, about section, experience, and skills — rewritten to attract the right eyes.',
      points: [
        'Full profile audit',
        'Keyword-optimized headline',
        'Compelling About section',
        'Achievement-focused experience',
        'Strategic skill selection',
      ],
    },
    {
      n: '02',
      title: 'Content Strategy',
      desc:
        'Learn what to post, when to post, and how to write content that builds authority.',
      points: [
        'Content calendar',
        'Hook formulas that work',
        'Thought leadership angles',
        'Engagement tactics',
        'Story-driven posts',
      ],
    },
    {
      n: '03',
      title: 'Network Growth',
      desc:
        'Build a targeted network that opens doors instead of collecting connections.',
      points: [
        'Ideal connection targeting',
        'Outreach message scripts',
        'Engagement strategy',
        'Follow-up sequences',
        'Community positioning',
      ],
    },
  ]
  return (
    <section className="section-pad" style={{ padding: '100px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>What I Do</SectionLabel>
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
            Profile to pipeline.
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
                <ul className="what-points">
                  {it.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Results() {
  const items = [
    { num: '48×', label: 'average profile view increase' },
    { num: '3 weeks', label: 'to measurable results' },
    { num: '200+', label: 'profiles transformed' },
    { num: '89%', label: 'get recruiter outreach in 30 days' },
  ]
  return (
    <section
      id="results"
      className="section-pad"
      style={{ padding: '100px 48px', background: '#f4f4f2' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Results</SectionLabel>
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
            Numbers don't lie.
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

function Webinars() {
  const drag = useDragScroll()
  const cards = [
    {
      badge: 'Free',
      tag: 'LinkedIn Basics',
      name: 'How to Write a LinkedIn Headline That Actually Gets You Found',
      meta: '47 min · 2,400 views',
    },
    {
      badge: 'Free',
      tag: 'Content Strategy',
      name: 'The 5-Post Framework That Grew My Network by 10,000',
      meta: '31 min · 1,800 views',
    },
    {
      badge: 'Free',
      tag: 'Job Search',
      name: 'LinkedIn Cold Outreach: Scripts That Get Replies',
      meta: '52 min · 3,100 views',
    },
    {
      badge: 'Premium',
      tag: 'Full System',
      name: 'The Complete LinkedIn Optimization Playbook',
      meta: '2h 14min · 890 views',
    },
  ]
  return (
    <section style={{ padding: '100px 0', overflow: 'hidden' }}>
      <div
        className="webinar-header-pad"
        style={{
          padding: '0 48px',
          maxWidth: 1200,
          margin: '0 auto 52px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 24,
        }}
      >
        <div>
          <ScrollReveal>
            <SectionLabel>Free Resources</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              style={{
                fontSize: 'clamp(32px, 4vw, 56px)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.05,
                textWrap: 'balance',
              }}
            >
              Learn before you commit.
            </h2>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={0.2} style={{ flexShrink: 0 }}>
          <a href="#" className="footer-link" style={{ fontSize: 14, fontWeight: 600 }}>
            View all →
          </a>
        </ScrollReveal>
      </div>
      <div
        ref={drag.ref}
        onMouseDown={drag.onMouseDown}
        onMouseLeave={drag.onMouseLeave}
        onMouseUp={drag.onMouseUp}
        onMouseMove={drag.onMouseMove}
        className="drag-scroll webinar-scroll-pad"
        style={{
          display: 'flex',
          gap: 20,
          padding: '0 48px',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
        }}
      >
        {cards.map((c) => (
          <div
            key={c.name}
            className="webinar-card"
            style={{
              flex: '0 0 340px',
              scrollSnapAlign: 'start',
              borderRadius: 20,
              overflow: 'hidden',
              background: '#f4f4f2',
              border: '1px solid #e8e8e4',
            }}
          >
            <div
              style={{
                height: 200,
                background: '#0c0c0b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.25)',
                  fontFamily: 'monospace',
                }}
              >
                session flyer
              </span>
              <div
                style={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  background: '#fafaf9',
                  color: '#0c0c0b',
                  padding: '4px 12px',
                  borderRadius: 100,
                  fontSize: 10,
                  fontWeight: 700,
                }}
              >
                {c.badge}
              </div>
            </div>
            <div style={{ padding: '24px 28px' }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#a8a8a0',
                  marginBottom: 8,
                }}
              >
                {c.tag}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.3,
                }}
              >
                {c.name}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: '#5a5a54',
                  marginTop: 8,
                  fontWeight: 500,
                }}
              >
                {c.meta}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  const items = [
    {
      quote:
        "My profile views went from 80 to over 4,000 per week in less than a month. Two recruiters reached out from companies I'd been targeting for years.",
      name: 'Sarah K.',
      role: 'Product Manager at Spotify',
    },
    {
      quote:
        'I was skeptical LinkedIn content would work for me. After 3 weeks of posting with the strategy, I had my first inbound job offer.',
      name: 'James T.',
      role: 'Software Engineer',
    },
    {
      quote:
        'The profile rewrite alone was worth it. My connection request acceptance rate tripled and I started getting replies to cold messages for the first time.',
      name: 'Priya M.',
      role: 'Marketing Director',
    },
  ]
  return (
    <section className="section-pad" style={{ padding: '100px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Testimonials</SectionLabel>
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
            What clients say.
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
                  background: '#f4f4f2',
                  borderRadius: 20,
                  padding: '36px 32px',
                  border: '1px solid #e8e8e4',
                  height: '100%',
                }}
              >
                <div
                  className="test-quote"
                  style={{ fontSize: 16, lineHeight: 1.65, color: '#0c0c0b', fontWeight: 400 }}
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

export default function LinkedIn() {
  return (
    <>
      <PageHero />
      <WhyLinkedIn />
      <WhatIDo />
      <Results />
      <Webinars />
      <Testimonials />
      <Booking
        badge="Book a Consultation"
        title="Let's build your brand."
        sub="One focused session to audit your profile, define your positioning, and give you a clear action plan. Results start fast."
        ctaLabel="Book a Consultation →"
        note="Google Meet or Zoom · 60 minutes · 1,000+ clients served"
      />
      <Footer />
    </>
  )
}
