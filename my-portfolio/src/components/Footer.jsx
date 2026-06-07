export default function Footer() {
  return (
    <footer
      className="footer-mobile"
      style={{
        borderTop: '1px solid #e8e8e4',
        padding: 48,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div
          style={{
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#0c0c0b',
            marginBottom: 8,
          }}
        >
          Your Name
        </div>
        <div style={{ fontSize: 14, color: '#a8a8a0', fontWeight: 400 }}>
          Helping people build, automate, and grow.
        </div>
      </div>
      <nav className="footer-links-mobile" style={{ display: 'flex', gap: 28 }}>
        <a href="#" className="footer-link">LinkedIn</a>
        <a href="#" className="footer-link">GitHub</a>
        <a href="#" className="footer-link">Twitter</a>
        <a href="mailto:hello@example.com" className="footer-link">Email</a>
      </nav>
    </footer>
  )
}
