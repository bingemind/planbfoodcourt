import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Home',    href: '#home'    },
  { label: 'About',   href: '#about'   },
  { label: 'Menu',    href: '#menu'    },
  { label: 'Gallery', href: '#gallery' },
]

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar({ onReserve }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
      <div
        className="navbar-logo"
        onClick={() => scrollTo('#home')}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && scrollTo('#home')}
        aria-label="Plan B Food Court – go to top"
      >
        <span className="navbar-logo-main">PLAN B</span>
        <span className="navbar-logo-sub">— Food Court —</span>
      </div>

      <ul className="navbar-links">
        {NAV_LINKS.map(link => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={e => { e.preventDefault(); scrollTo(link.href) }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <button className="navbar-cta" onClick={onReserve}>
        Reserve Now
      </button>

      <button className="navbar-menu-toggle" aria-label="Open menu">
        <span /><span /><span />
      </button>
    </nav>
  )
}
