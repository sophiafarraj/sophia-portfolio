import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1.2rem 4rem',
      background: scrolled ? 'rgba(10,14,26,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #1e2d50' : 'none',
      transition: 'all 0.3s ease'
    }}>
      <a href="#hero" style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: '1.1rem',
        color: '#4f8ef7',
        letterSpacing: '0.05em',
        fontWeight: 700
      }}>SF.dev</a>

      <ul style={{
        display: 'flex', gap: '2rem', listStyle: 'none',
      }}>
        {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} style={{
              color: '#8892b0',
              fontSize: '0.9rem',
              fontWeight: 500,
              letterSpacing: '0.03em',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = '#4f8ef7'}
              onMouseLeave={e => e.target.style.color = '#8892b0'}
            >{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}