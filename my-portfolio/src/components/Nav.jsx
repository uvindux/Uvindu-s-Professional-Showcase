import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useNavScroll } from '../hooks/useNavScroll'

export default function Nav() {
  const scrolled = useNavScroll(40)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const handleSectionLink = (e, hash) => {
    e.preventDefault()
    if (isHome) {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/${hash}`)
    }
  }

  const handleBook = (e) => {
    e.preventDefault()
    const el = document.querySelector('#booking')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/#booking')
    }
  }

  return (
    <nav
      className={`nav-padded${scrolled ? ' scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '16px 48px' : '24px 48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(250, 250, 249, 0.72)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid #e8e8e4' : '1px solid transparent',
        transition: 'border-color 0.3s ease, padding 0.3s ease',
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          textDecoration: 'none',
          color: '#0c0c0b',
        }}
      >
        Your Name
      </Link>
      <ul
        className="nav-links-desktop"
        style={{ display: 'flex', gap: 36, listStyle: 'none' }}
      >
        <li>
          <a
            href="#who"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, '#who')}
          >
            About
          </a>
        </li>
        <li>
          <Link
            to="/tutoring"
            className={`nav-link${location.pathname === '/tutoring' ? ' active' : ''}`}
          >
            Tutoring
          </Link>
        </li>
        <li>
          <Link
            to="/linkedin"
            className={`nav-link${location.pathname === '/linkedin' ? ' active' : ''}`}
          >
            LinkedIn
          </Link>
        </li>
        <li>
          <a
            href="#projects"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, '#projects')}
          >
            Projects
          </a>
        </li>
      </ul>
      <a href="#booking" onClick={handleBook} className="btn-nav">
        Book a call →
      </a>
    </nav>
  )
}
