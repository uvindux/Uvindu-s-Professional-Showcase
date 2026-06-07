import { useRef } from 'react'
import { useMouseParallax } from '../hooks/useMouseParallax'
import { COUNTRIES } from '../data/countries'

export default function Hero() {
  const s1 = useRef(null)
  const s2 = useRef(null)
  const s3 = useRef(null)
  const s4 = useRef(null)
  const s5 = useRef(null)
  const s6 = useRef(null)

  useMouseParallax([
    { el: s1, depth: 0.2 },
    { el: s2, depth: 0.4 },
    { el: s3, depth: 0.6 },
    { el: s4, depth: 0.15 },
    { el: s5, depth: 0.8 },
    { el: s6, depth: 0.5 },
  ])

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="hero-pad"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '96px 48px 96px',
        textAlign: 'center',
      }}
    >
      {/* ─── Atmosphere: drifting color blobs (always animated) ─── */}
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="mesh-blob mesh-blob-1" />
        <div className="mesh-blob mesh-blob-2" />
        <div className="mesh-blob mesh-blob-3" />
      </div>

      {/* ─── 3D rotating cards (always animated) ─── */}
      <div className="hero-3d-card hero-3d-card-1" aria-hidden="true" />
      <div className="hero-3d-card hero-3d-card-2" aria-hidden="true" />

      {/* ─── Parallax geometric shapes (mouse-reactive + slow rotation) ─── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div
          ref={s1}
          className="shape shape-rotate-slow"
          style={{
            width: 480,
            height: 480,
            borderRadius: '50%',
            border: '1px solid rgba(0,0,0,0.06)',
            top: -80,
            right: -80,
          }}
        />
        <div
          ref={s2}
          className="shape shape-rotate-medium"
          style={{
            width: 220,
            height: 220,
            borderRadius: '50%',
            border: '1px solid rgba(0,0,0,0.08)',
            bottom: 120,
            left: 80,
          }}
        />
        <div
          ref={s3}
          className="shape shape-rotate-fast"
          style={{
            width: 80,
            height: 80,
            background: 'rgba(0,0,0,0.04)',
            top: '30%',
            right: '15%',
            borderRadius: 20,
          }}
        />
        <div
          ref={s4}
          className="shape shape-rotate-slow"
          style={{
            width: 320,
            height: 320,
            borderRadius: '50%',
            border: '1px solid rgba(0,0,0,0.05)',
            bottom: -60,
            right: '20%',
          }}
        />
        <div
          ref={s5}
          className="shape shape-pulse"
          style={{
            width: 12,
            height: 12,
            background: '#0c0c0b',
            top: '25%',
            left: '20%',
            borderRadius: '50%',
            opacity: 0.15,
          }}
        />
        <div
          ref={s6}
          className="shape shape-rotate-medium"
          style={{
            width: 40,
            height: 40,
            border: '2px solid rgba(0,0,0,0.08)',
            bottom: '30%',
            left: '12%',
            borderRadius: '50%',
          }}
        />
      </div>

      {/* Tag badge */}
      <div
        className="fade-up-1"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: '#f4f4f2',
          border: '1px solid #e8e8e4',
          padding: '6px 16px',
          borderRadius: '100px',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: '#5a5a54',
          marginBottom: 28,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#0c0c0b',
            opacity: 0.4,
          }}
        />
        Available for new projects
      </div>

      {/* Headline */}
      <h1
        className="fade-up-2"
        style={{
          fontSize: 'clamp(48px, 7.5vw, 104px)',
          fontWeight: 900,
          lineHeight: 0.95,
          letterSpacing: '-0.04em',
          position: 'relative',
          zIndex: 1,
          maxWidth: '14ch',
          textWrap: 'balance',
        }}
      >
        I build systems that
        <br />
        <span
          style={{
            display: 'inline-block',
            position: 'relative',
            overflow: 'hidden',
            height: '1em',
            verticalAlign: 'bottom',
          }}
        >
          <span
            className="hero-rotating-inner"
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <span style={{ display: 'block', lineHeight: 1 }}>save time.</span>
            <span style={{ display: 'block', lineHeight: 1 }}>scale fast.</span>
            <span style={{ display: 'block', lineHeight: 1 }}>earn more.</span>
            <span style={{ display: 'block', lineHeight: 1 }}>work smarter.</span>
            <span style={{ display: 'block', lineHeight: 1 }}>save time.</span>
          </span>
        </span>
      </h1>

      {/* Trusted-by social proof */}
      <div
        className="fade-up-trust"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          marginTop: 28,
          padding: '7px 16px',
          background: 'rgba(255,255,255,0.65)',
          border: '1px solid #e8e8e4',
          borderRadius: 100,
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          position: 'relative',
          zIndex: 1,
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '90vw',
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: '#5a5a54',
            letterSpacing: '-0.005em',
            whiteSpace: 'nowrap',
          }}
        >
          Trusted across 20+ countries
        </span>
        <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#d0d0c8' }} />
        <div style={{ display: 'flex', gap: 4 }}>
          {COUNTRIES.slice(0, 8).map((c) => (
            <img
              key={c.code}
              src={`https://flagcdn.com/24x18/${c.code}.png`}
              srcSet={`https://flagcdn.com/48x36/${c.code}.png 2x`}
              alt={c.name}
              width={22}
              height={16}
              loading="lazy"
              decoding="async"
              style={{ borderRadius: 2, display: 'block', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
            />
          ))}
        </div>
      </div>

      {/* Subtitle */}
      <p
        className="fade-up-3"
        style={{
          fontSize: 'clamp(14px, 1.7vw, 17px)',
          color: '#5a5a54',
          fontWeight: 400,
          letterSpacing: '-0.01em',
          lineHeight: 1.6,
          maxWidth: '56ch',
          margin: '20px auto 0',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Web Development · AI Automation · Tutoring · Career Guidance · LinkedIn Optimization
      </p>

      {/* CTAs */}
      <div
        className="fade-up-4"
        style={{
          display: 'flex',
          gap: 12,
          justifyContent: 'center',
          marginTop: 32,
          position: 'relative',
          zIndex: 1,
          flexWrap: 'wrap',
        }}
      >
        <a
          href="#paths"
          className="btn-primary"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('#paths')
          }}
        >
          Choose Your Path
        </a>
        <a
          href="#booking"
          className="btn-secondary"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('#booking')
          }}
        >
          Book a Session
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        className="fade-in-late hero-scroll-indicator"
        onClick={() => scrollTo('#who')}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 1,
          cursor: 'pointer',
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#a8a8a0',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 36,
            background: '#e8e8e4',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            className="scroll-drop-bar"
            style={{
              position: 'absolute',
              top: '-100%',
              left: 0,
              right: 0,
              height: '100%',
              background: '#0c0c0b',
            }}
          />
        </div>
      </div>
    </section>
  )
}
