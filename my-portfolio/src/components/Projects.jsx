import ScrollReveal from './ScrollReveal'
import SectionLabel from './SectionLabel'

function ProjectCard({ wide, tag, name, desc, delay }) {
  return (
    <ScrollReveal
      delay={delay}
      className={`project-card${wide ? ' wide' : ''}`}
      style={{
        borderRadius: 20,
        overflow: 'hidden',
        border: '1px solid #e8e8e4',
        cursor: 'pointer',
        position: 'relative',
        gridColumn: wide ? 'span 2' : 'span 1',
      }}
    >
      <div
        className="project-thumb"
        style={{
          height: wide ? 360 : 260,
          overflow: 'hidden',
          position: 'relative',
          background: '#f4f4f2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          className="project-thumb-inner"
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#a8a8a0',
              fontFamily: 'monospace',
            }}
          >
            project preview
          </div>
          <div style={{ width: 60, height: 1, background: '#d0d0c8' }} />
        </div>
        <div
          className="project-overlay"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(12,12,11,0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              color: '#fafaf9',
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            View Project →
          </div>
        </div>
      </div>
      <div style={{ padding: '28px 32px' }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#a8a8a0',
            marginBottom: 10,
          }}
        >
          {tag}
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.03em' }}>
          {name}
        </div>
        <div
          style={{
            fontSize: 14,
            color: '#5a5a54',
            marginTop: 8,
            lineHeight: 1.5,
          }}
        >
          {desc}
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function Projects() {
  return (
    <section className="section-pad" style={{ padding: '120px 48px' }}>
      <div id="projects" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Selected Work</SectionLabel>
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
            Projects.
          </h2>
        </ScrollReveal>

        <div
          className="grid-projects-mobile"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 24,
            marginTop: 64,
          }}
        >
          <ProjectCard
            wide
            delay={0.2}
            tag="AI Automation · Web App"
            name="Automated Client Onboarding System"
            desc="Reduced onboarding time from 2 days to 15 minutes with AI-powered workflows."
          />
          <ProjectCard
            delay={0.1}
            tag="Web Development"
            name="SaaS Landing Page"
            desc="Clean, conversion-focused site for a B2B software startup."
          />
          <ProjectCard
            delay={0.2}
            tag="LinkedIn · Personal Brand"
            name="Profile Transformation"
            desc="From 50 to 2,400+ profile views per week after a full brand overhaul."
          />
        </div>
      </div>
    </section>
  )
}
