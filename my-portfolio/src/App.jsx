import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import LinkedIn from './pages/LinkedIn'
import Tutoring from './pages/Tutoring'
import Nav from './components/Nav'
import StickyBook from './components/StickyBook'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50)
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Nav />
      <StickyBook />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/linkedin" element={<LinkedIn />} />
        <Route path="/tutoring" element={<Tutoring />} />
      </Routes>
    </BrowserRouter>
  )
}
